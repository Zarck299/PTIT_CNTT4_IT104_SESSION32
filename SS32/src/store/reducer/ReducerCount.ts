const initialState = {
    count: 0,
    status: true
}
export const reducerCounter:any = (state= initialState, action: any) =>{
    switch (action.type) {
        case "INCREAMENT":
            console.log("Thực hiện tăng count");
            state.count= state.count +1
            return {...state}
        default:
            console.log("Thực hiện giảm count");
            state.count= state.count -1
            return {...state}
    }
}