import {BACKEND_HOST, BACKEND_PORT, BACKEND_API_VERSION, BACKEND_API_URL, SKIP_BACKEND} from './defs.ts'

export class UserInfo {
  constructor(email: string, name: string = 'N/A', id: string = 'N/A', phoneNumber: string = '0123456789', status: string = 'unsubscribed') {
    this.name = name,
    this.email = email,
    this.id = id,
    this.phoneNumber = phoneNumber,
    this.status = status
  }
  
  name: string
  email: string
  id: string
  phoneNumber: string
  status: string
}

export async function getUsers() {
  if (BACKEND_HOST === '' || BACKEND_PORT === '' || BACKEND_API_VERSION === '') {
    console.log('No Backend API URL provided. Please set the BACKEND_HOST, BACKEND_PORT, and BACKEND_API_VERSION environment variables.')
    return SKIP_BACKEND
  }

  return await fetch(`${BACKEND_API_URL}/user`, {
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('access_token')}`
    },
  })
}

export async function deleteUser(userId: string) {
  if (BACKEND_HOST === '' || BACKEND_PORT === '' || BACKEND_API_VERSION === '') {
    console.log('No Backend API URL provided. Please set the BACKEND_HOST, BACKEND_PORT, and BACKEND_API_VERSION environment variables.')
    return SKIP_BACKEND
  }

  return await fetch(`${BACKEND_API_URL}/user/${encodeURIComponent(userId)}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('access_token')}`
    },
  })
}

export async function updateUser(userId: string, userInfo: UserInfo) {
  if (BACKEND_HOST === '' || BACKEND_PORT === '' || BACKEND_API_VERSION === '') {
    console.log('No Backend API URL provided. Please set the BACKEND_HOST, BACKEND_PORT, and BACKEND_API_VERSION environment variables.')
    return SKIP_BACKEND
  }

  return await fetch(`${BACKEND_API_URL}/user/${encodeURIComponent(userId)}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('access_token')}`
    },
    body: JSON.stringify({
      username: userInfo.name,
      ...userInfo,
    }),
  })
}

// This is a public route. It doesn't need an access token.
export async function adminSignup(username: string, password: string, userInfo: UserInfo) {
  if (BACKEND_HOST === '' || BACKEND_PORT === '' || BACKEND_API_VERSION === '') {
    console.log('No Backend API URL provided. Please set the BACKEND_HOST, BACKEND_PORT, and BACKEND_API_VERSION environment variables.')
    return SKIP_BACKEND
  }

  const response = await fetch(`${BACKEND_API_URL}/user/register-admin`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ 
      username: username,
      password: password,
      ...userInfo
    }),
  })
  return response
}

export async function passengerSignup(username: string, password: string, userInfo: UserInfo) {
  if (BACKEND_HOST === '' || BACKEND_PORT === '' || BACKEND_API_VERSION === '') {
    console.log('No Backend API URL provided. Please set the BACKEND_HOST, BACKEND_PORT, and BACKEND_API_VERSION environment variables.')
    return SKIP_BACKEND
  }

  const response = await fetch(`${BACKEND_API_URL}/user/register-passenger`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('access_token')}`
    },
    body: JSON.stringify({ 
      username: username,
      password: password,
      ...userInfo
    }),
  })
  return response
}

export async function driverSignup(username: string, password: string, userInfo: UserInfo) {
  if (BACKEND_HOST === '' || BACKEND_PORT === '' || BACKEND_API_VERSION === '') {
    console.log('No Backend API URL provided. Please set the BACKEND_HOST, BACKEND_PORT, and BACKEND_API_VERSION environment variables.')
    return SKIP_BACKEND
  }

  const response = await fetch(`${BACKEND_API_URL}/user/register-driver`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('access_token')}`
    },
    body: JSON.stringify({ 
      username: username,
      password: password,
      ...userInfo
    }),
  })
  return response
}

export async function supervisorSignup(username: string, password: string, userInfo: UserInfo) {
  if (BACKEND_HOST === '' || BACKEND_PORT === '' || BACKEND_API_VERSION === '') {
    console.log('No Backend API URL provided. Please set the BACKEND_HOST, BACKEND_PORT, and BACKEND_API_VERSION environment variables.')
    return SKIP_BACKEND
  }

  const response = await fetch(`${BACKEND_API_URL}/user/register-supervisor`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('access_token')}`
    },
    body: JSON.stringify({ 
      username: username,
      password: password,
      ...userInfo
    }),
  })
  return response
}