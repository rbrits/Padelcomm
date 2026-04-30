-- supabase/schema.sql

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Profiles Table (extends Supabase Auth)
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  first_name text,
  last_name text,
  skill_level text check (skill_level in ('beginner', 'intermediate', 'advanced')),
  role text default 'player' check (role in ('player', 'manager')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Facilities Table
create table public.facilities (
  id uuid default uuid_generate_v4() primary key,
  manager_id uuid references public.profiles(id) not null,
  name text not null,
  address text not null,
  description text,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Courts Table
create table public.courts (
  id uuid default uuid_generate_v4() primary key,
  facility_id uuid references public.facilities(id) on delete cascade not null,
  name text not null,
  court_type text default 'outdoor',
  price_per_hour numeric not null
);

-- 4. Bookings Table
create table public.bookings (
  id uuid default uuid_generate_v4() primary key,
  court_id uuid references public.courts(id) on delete cascade not null,
  user_id uuid references public.profiles(id) not null,
  start_time timestamp with time zone not null,
  end_time timestamp with time zone not null,
  status text default 'pending' check (status in ('pending', 'confirmed', 'cancelled', 'blocked')),
  stripe_payment_id text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. Matches Table
create table public.matches (
  id uuid default uuid_generate_v4() primary key,
  booking_id uuid references public.bookings(id) on delete cascade,
  creator_id uuid references public.profiles(id) not null,
  target_skill_level text,
  max_players integer default 4,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. Match Players Table (Many-to-Many)
create table public.match_players (
  match_id uuid references public.matches(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  joined_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (match_id, user_id)
);

-- Setup Row Level Security (RLS)

alter table public.profiles enable row level security;
alter table public.facilities enable row level security;
alter table public.courts enable row level security;
alter table public.bookings enable row level security;
alter table public.matches enable row level security;
alter table public.match_players enable row level security;

-- Profiles: Anyone can view, users can update their own
create policy "Public profiles are viewable by everyone." on public.profiles for select using (true);
create policy "Users can insert their own profile." on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile." on public.profiles for update using (auth.uid() = id);

-- Facilities: Anyone can view, only managers can create/update their own
create policy "Facilities are viewable by everyone." on public.facilities for select using (true);
create policy "Managers can create facilities." on public.facilities for insert with check (auth.uid() = manager_id);
create policy "Managers can update own facilities." on public.facilities for update using (auth.uid() = manager_id);

-- Courts: Anyone can view, managers can manage courts in their facility
create policy "Courts are viewable by everyone." on public.courts for select using (true);
create policy "Managers can insert courts for their facility" on public.courts for insert with check (
  exists (select 1 from public.facilities f where f.id = facility_id and f.manager_id = auth.uid())
);

-- Bookings: Users can see all (for availability), users can create their own, managers can manage for their courts
create policy "Bookings are viewable by everyone." on public.bookings for select using (true);
create policy "Users can insert their own bookings." on public.bookings for insert with check (auth.uid() = user_id);
create policy "Managers can update bookings for their courts" on public.bookings for update using (
  exists (
    select 1 from public.courts c 
    join public.facilities f on c.facility_id = f.id 
    where c.id = court_id and f.manager_id = auth.uid()
  )
);

-- Matches: Publicly viewable, users can create and join
create policy "Matches are viewable by everyone." on public.matches for select using (true);
create policy "Users can create matches." on public.matches for insert with check (auth.uid() = creator_id);
create policy "Match players viewable by everyone." on public.match_players for select using (true);
create policy "Users can join matches." on public.match_players for insert with check (auth.uid() = user_id);
