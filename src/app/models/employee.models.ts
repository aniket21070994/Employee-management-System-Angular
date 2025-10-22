export interface Skill{
    skillName:string
}
export interface Employee {
    name: string
    email: string
    age: number
    department: string
    skills: Skill[]
}
export interface loginData {
    email: string
    password: string
}

