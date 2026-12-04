export interface Employee{
    id:number;
    firstName:string;
    lastName:string;
    email:string;
    phone:string;
    department:string;
    jobTitle:string;
    joiningDate:string;
}

export type EmployeeRequest=Omit<Employee, 'id'>;