'use strict';
const db = uniCloud.database();

exports.main = async (event, context) => {
  const { phone, code } = event;

  const collection = db.collection('captcha_records');
  const res = await collection
    .where({
      phone: phone,
      code: code,
      expire_time: db.command.gte(Date.now()) // 未过期
    })
    .get();

  if (res.data.length > 0) {
    // 验证成功，删除该验证码记录
    await collection.doc(res.data[0]._id).remove();
    return { success: true };
  } else {
    return { success: false, message: '验证码错误或已过期' };
  }
};