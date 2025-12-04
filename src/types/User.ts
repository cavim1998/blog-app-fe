import { AxiosResponse } from "axios"

export interface UserTypes {
  dataUser: UserDataTypes
  isLoading: boolean
  callSignUp: (data: ParamSignUp) => void
  callSingIn: (data: ParamSignIn) => void
}

export interface ParamSignUp {
  email: string
  name: string
  password: string
}

export interface ParamSignIn {
  login: string
  password: string
}

export type BackendlessError = {
  code: number
  message: string
}

export type BackendlessObject = {
  objectId: string
  created?: number
  updated?: number
  [key: string]: any
}

export interface UserDataTypes {
  created: number
  ownerId: string
  name: string
  "user-token": string
  updated: number
  objectId: string
  email: string
}