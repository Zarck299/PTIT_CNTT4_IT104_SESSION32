export interface User {
  id: number;
  userName: string;
  gender: string;
  dateBirth: string;
  address: string;
}
const initialState: User[] = [
  { id: 1, userName: "Nguyễn Văn A", gender: "Nam", dateBirth: "2000-01-01", address: "Hà Nội" },
  { id: 2, userName: "Nguyễn Thị B", gender: "Nữ", dateBirth: "2001-02-02", address: "TP.HCM" },
];

export const listStudents = (state = initialState, action: any): User[] => {
  switch (action.type) {
    default:
      return state;
  }
};