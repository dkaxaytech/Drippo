export type UserRole = 'admin' | 'teacher' | 'reviewer'
export type UserStatus = 'active' | 'pending' | 'inactive'

export type User = {
  id: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
  submissions: number
  joinedAt: string
}

export const users: User[] = [
  {
    id: 'usr_001',
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@school.edu',
    role: 'teacher',
    status: 'active',
    submissions: 142,
    joinedAt: '2024-08-12',
  },
  {
    id: 'usr_002',
    name: 'James Chen',
    email: 'james.chen@school.edu',
    role: 'reviewer',
    status: 'active',
    submissions: 89,
    joinedAt: '2024-09-03',
  },
  {
    id: 'usr_003',
    name: 'Emma Wilson',
    email: 'emma.wilson@school.edu',
    role: 'teacher',
    status: 'pending',
    submissions: 0,
    joinedAt: '2025-06-28',
  },
  {
    id: 'usr_004',
    name: 'Michael Brown',
    email: 'michael.brown@drippo.com',
    role: 'admin',
    status: 'active',
    submissions: 12,
    joinedAt: '2023-11-15',
  },
  {
    id: 'usr_005',
    name: 'Olivia Davis',
    email: 'olivia.davis@school.edu',
    role: 'teacher',
    status: 'active',
    submissions: 203,
    joinedAt: '2024-01-22',
  },
  {
    id: 'usr_006',
    name: 'Daniel Lee',
    email: 'daniel.lee@school.edu',
    role: 'reviewer',
    status: 'inactive',
    submissions: 56,
    joinedAt: '2024-03-08',
  },
  {
    id: 'usr_007',
    name: 'Sophia Martinez',
    email: 'sophia.martinez@school.edu',
    role: 'teacher',
    status: 'active',
    submissions: 178,
    joinedAt: '2024-05-17',
  },
  {
    id: 'usr_008',
    name: 'William Taylor',
    email: 'william.taylor@school.edu',
    role: 'teacher',
    status: 'pending',
    submissions: 0,
    joinedAt: '2025-07-01',
  },
  {
    id: 'usr_009',
    name: 'Ava Johnson',
    email: 'ava.johnson@drippo.com',
    role: 'admin',
    status: 'active',
    submissions: 4,
    joinedAt: '2023-08-30',
  },
  {
    id: 'usr_010',
    name: 'Ethan White',
    email: 'ethan.white@school.edu',
    role: 'reviewer',
    status: 'active',
    submissions: 67,
    joinedAt: '2024-10-11',
  },
  {
    id: 'usr_011',
    name: 'Isabella Garcia',
    email: 'isabella.garcia@school.edu',
    role: 'teacher',
    status: 'inactive',
    submissions: 31,
    joinedAt: '2024-02-14',
  },
  {
    id: 'usr_012',
    name: 'Noah Anderson',
    email: 'noah.anderson@school.edu',
    role: 'teacher',
    status: 'active',
    submissions: 95,
    joinedAt: '2024-07-25',
  },
]
