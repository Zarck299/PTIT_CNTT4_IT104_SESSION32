const initialState = {
    numberCount: 0,
    status: true
}
export const numberCount:any = (state= initialState, action: any) =>{
    switch (action.type) {
        case "INCREAMENT":
            console.log("Thực hiện tăng count");
            state.numberCount= state.numberCount +1
            return {...state}
        default:
            console.log("Thực hiện giảm count");
            state.numberCount= state.numberCount -1
            return {...state}
    }
}