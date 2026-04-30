'use strict';
const db = uniCloud.database();

exports.main = async (event, context) => {
  const { phone } = event;

  // 生成6位随机验证码
  const code = Math.floor(100000 + Math.random() * 900000).toString();

  // 模拟发送短信（实际项目中调用腾讯云/阿里云短信API）
  console.log(`模拟发送验证码: ${code} 到 ${phone}`);

  // 存入数据库（实际项目中设置过期时间，如5分钟）
  const collection = db.collection('captcha_records');
  await collection.add({
    phone,
    code,
    expire_time: Date.now() + 5 * 60 * 1000, // 5分钟后过期
    created_at: Date.now()
  });

  return {
    success: true,
    message: '验证码发送成功（模拟）'
  };
};