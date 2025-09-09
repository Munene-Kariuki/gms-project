export interface RegisterData {
  firstName: string
  middleName: string
  lastName: string
  idNumber: number | null
  phoneNumber: number | null
  gender: string
  email: string
  password: string
  confirmPassword: string
  country: string
  county: string
  city: string
}

export interface CountryOption {
  value: string;
  label: string;
}