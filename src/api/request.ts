import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import { baseUrl } from "@/utils/baseConfig";

// 简单的 Axios 二次封装
export interface RequestConfig<T = any> extends AxiosRequestConfig {
  // 请求成功后返回的数据类型
  responseTypeData?: T;
}
const instance: AxiosInstance = axios.create({
  baseURL: baseUrl,
  timeout: 60000,
  headers: {
    "Content-Type": "application/json"
  }
});
// 请求拦截器：注入 token（从 localStorage 或全局 store）
instance.interceptors.request.use(
  config => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        // 保持现有 headers，并确保类型为 Record<string, any>
        const headers = { ...((config.headers as Record<string, any>) || {}) };
        headers.Authorization = `Bearer ${token}`;
        config.headers = headers as any;
      }
    } catch (e) {
      // ignore
    }
    return config;
  },
  error => Promise.reject(error)
);
// 响应拦截器：统一处理状态码和错误
instance.interceptors.response.use(
  (response: AxiosResponse) => {
    // 如果后端存在统一的业务码，可在此处理
    return response;
  },
  error => {
    // 简单错误处理，项目可根据需要扩展
    if (error.response) {
      const status = error.response.status;
      if (status === 401) {
        // 未授权：清理登录并跳转到登录页（根据项目路由实现）
        localStorage.removeItem("token");
        // window.location.href = '/login'; // 可选
      }
    }
    return Promise.reject(error);
  }
);
// 通用 request 方法，支持泛型
export async function request<T = any>(config: AxiosRequestConfig): Promise<T> {
  const resp = await instance.request<T>(config);
  return resp.data as unknown as T;
}
// 常用方法封装
export function get<T = any>(
  url: string,
  params?: any,
  config?: AxiosRequestConfig
) {
  return request<T>({ ...config, url, method: "GET", params });
}

export function post<T = any>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig
) {
  return request<T>({ ...config, url, method: "POST", data });
}

export function put<T = any>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig
) {
  return request<T>({ ...config, url, method: "PUT", data });
}

export function del<T = any>(
  url: string,
  params?: any,
  config?: AxiosRequestConfig
) {
  return request<T>({ ...config, url, method: "DELETE", params });
}

export function patch<T = any>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig
) {
  return request<T>({ ...config, url, method: "PATCH", data });
}

export const setRequest = (url: string) => {
  return {
    // 列表查询
    get: (params: any = {}) => get(url, params),
    getOne: (params: any = {}) => get(`${url}/${params.id}`, {}),
    // 新增
    add: (params: any) => post(url, params),
    // 批量新增
    addBatch: (params: any) => post(`${url}/batch`, params),
    // 修改
    edit: (params: any) => patch(`${url}/${params.id}`, params),
    // 批量修改
    editBatch: (params: any) => patch(`${url}/batch`, params),
    // 批量删除（传 id 数组）
    batchDel: (ids: any) =>
      request({ url, method: "DELETE", data: { id: ids } }),
    // 导出（以 blob 返回）
    export: (params: any = {}) =>
      request({ url, method: "GET", params, responseType: "blob" as any }),
    // 删除（支持单个id、数组或对象）
    delete: (params: any) => {
      if (Array.isArray(params)) {
        return request({ url, method: "DELETE", data: { id: params } });
      } else if (["number", "string"].includes(typeof params)) {
        return request({
          url: `${url}/${params}`,
          method: "DELETE",
          data: { force: false }
        });
      } else {
        return request({
          url: `${url}/${params.id}`,
          method: "DELETE",
          data: { force: false }
        });
      }
    },
    // 动态请求调用，type: 'get'|'post'|'put'|'patch'|'delete'
    request: (
      type: string,
      params: any = {},
      config: AxiosRequestConfig = {},
      address: string = url
    ) => {
      const method = type.toLowerCase();
      switch (method) {
        case "get":
          return get(address, params, config);
        case "post":
          return post(address, params, config);
        case "put":
          return put(address, params, config);
        case "patch":
          return patch(address, params, config);
        case "delete":
          // if config should include body, caller can pass it in config
          return request({
            ...config,
            url: address,
            method: "DELETE",
            data: params
          });
        default:
          // fallback to generic request
          return request({
            ...config,
            url: address,
            method: method.toUpperCase(),
            data: params
          });
      }
    }
  };
};
export default instance;
