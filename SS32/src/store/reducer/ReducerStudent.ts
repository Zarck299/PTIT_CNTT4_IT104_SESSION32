const initialState = {
    users: [
        {
            id: 1,
            name: "Linh"
        },
        {
            id: 2,
            name: "Duy"
        },
        {
            id: 3,
            name: "Hanh"
        }
    ]
}
export const reducerStudents = (state = initialState, action: any) =>{
    switch (action.type) {
        case "ADD":
            return state;
        case "EDIT":
            return state;
        case "DELETE":
            return state;        
        default:
            return state
    }
}