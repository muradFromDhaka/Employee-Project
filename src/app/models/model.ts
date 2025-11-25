export interface Employee {
  id: number;
  name: string;
  email: string;
  position: string;
  salary: number;
  joiningDate: Date;
  DateOfBirth: Date;
}

export interface Shareholder {
  name: string;
  position: string;
  photo: string;
}

export interface Award {
  title: string;
  year: number;
  description: string;
}