// 不同模块的代码
import request, { get, post, put, del, patch, setRequest } from "@/api/request"
// 示例代码
export const loginApi={
    login: (data: any) => post('/login', data),
}

