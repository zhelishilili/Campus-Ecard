# 二维码生成 分享图片 组件化 临时路径  微信小程序 vue3.0版本
	
	根据内容生成二维码，并生成图片的临时地址，同时分享给好友
	
# git 地址 [](https://gitee.com/thisold/web-log/tree/master/%E5%B0%8F%E6%9D%8E%E7%BB%84%E4%BB%B6%E5%BA%93/uni-app)

# 使用方式
```vue
<leeQrCode ref="leeQrCodeRef"></leeQrCode>
```

```javascript
import leeQrCode from "@/uni_modules/lee-qrcode/components/lee-qrcode/lee-qrcode.vue";
const leeQrCodeRef = ref(null)
// 调用
leeQrCodeRef.value.getQRcode("https://www.baidu.com/")
```

# 使用范围

	vue3.0 uniapp 微信小程序 h5


# 组件更新日志

| 序号	| 更新内容				| 修改时间				|
| ----	| --------				| ----------------------|
| 1		| 初始化二维码生成并分享	| 2024年8月16日 16点03分	|

# 组件创建时间：2024年8月16日 16点03分