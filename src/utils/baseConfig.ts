
export const protocol = window?.sys_con?.ssl ? "https://" : "http://";
export const hostname = location.hostname;
export const port = location.port;
export const isDev = process.env.NODE_ENV === 'development'
// webapi的接口本地可以代理
export const baseUrl = protocol + hostname + ":" + port;
// websocket的接口不能代理
// 获取环境变量
const targetHost = '192.168.31.165:854'
export const webRtcUrl = isDev ? protocol + targetHost : baseUrl;
export const wsUrl = isDev ? ((window?.sys_con?.ssl ? "wss://" : "ws://") + targetHost) : ((window.sys_con.ssl ? "wss://" : "ws://") + hostname + ":" + port);



