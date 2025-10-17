//  如果使用工厂函数创建一些表单或者table 但是不依赖于后端接口 则可以直接在这里定义并导出
// 示例   settingSchema
export const settingSchema = [
  {
    field: "overlap_ratio",
    title: "重叠率参数",
    default: null,
    attributes: {},
    type: "number",
    order: 2,
    verify: [
      {
        required: true,
        message: "重叠率不能为空"
      }
    ],
    icon: "",
    des: "",
    width: null,
    hidden: [],
    disable: [],
    unique: {},
    bind: [],
    json: [],
    jsonOptions: {}
  },
  {
    field: "cloud_host",
    title: "云服务器地址",
    default: null,
    attributes: {},
    type: "text",
    options: {
      data: [],
      render: "tag"
    },
    order: 2,
    verify: [
      {
        pattern:
          /^(25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?):([0-9]{1,5})$/,
        message: "必须符合IP地址和端口号的书写规范"
      },
      {
        required: true,
        message: "地址不能为空"
      },
      {
        min: 0,
        max: 255,
        message: "长度在 0 到 255 个字符",
        trigger: "blur"
      }
    ],
    icon: "",
    des: "",
    width: null,
    hidden: [],
    disable: [],
    unique: {},
    bind: [],
    json: [],
    jsonOptions: {}
  }
];
