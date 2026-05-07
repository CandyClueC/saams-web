// utils/request.js
// 这里的地址填你后端的本地 IP (注意：在微信开发者工具里测试时，要在右上角详情里勾选“不校验合法域名”)
export const BASE_URL = 'http://127.0.0.1:8032'; 

// 请求队列，用于取消请求
const requestQueue = new Map();

/**
 * 网络请求封装
 * @param {Object} options - 请求配置
 * @returns {Promise} - 返回Promise
 */
export const request = (options) => {
	// 生成请求ID
	const requestId = `${options.method || 'GET'}_${options.url}_${Date.now()}`;
	
	// 存储请求
	requestQueue.set(requestId, true);
	
	// 显示加载状态
	if (options.showLoading !== false) {
		uni.showLoading({
			title: options.loadingText || '加载中...',
			mask: options.loadingMask !== false
		});
	}
	
	return new Promise((resolve, reject) => {
		// 从本地缓存获取 token
		const token = uni.getStorageSync('token'); 
		
		uni.request({
			url: BASE_URL + options.url,
			method: options.method || 'GET',
			data: options.data || {},
			header: {
				// 如果有 token，就塞进请求头里
				'Authorization': token ? token : '', 
				'Content-Type': options.contentType || 'application/json',
				...options.header
			},
			timeout: options.timeout || 30000, // 默认30秒超时
			success: (res) => {
				// 检查请求是否被取消
				if (!requestQueue.get(requestId)) {
					reject(new Error('请求已取消'));
					return;
				}
				
				const data = res.data;
				// 后端定义的 code: 200 为成功
				if (data.code === 200) {
					resolve(data);
				} 
				// 后端拦截器返回 401，说明未登录或 Token 过期
				else if (data.code === 401) {
					uni.showToast({ title: '请先登录', icon: 'none' });
					uni.removeStorageSync('token'); // 清除失效 token
					// 跳转到登录页
					uni.navigateTo({ url: '/pages/login/login' }); 
					reject(data.msg);
				} else {
					// 显示错误信息，但不中断流程
					if (options.showError !== false) {
						uni.showToast({ 
							title: data.msg || '请求失败', 
							icon: 'none',
							duration: 2000
						});
					}
					reject(data.msg || '请求失败');
				}
			},
			fail: (err) => {
				// 检查请求是否被取消
				if (!requestQueue.get(requestId)) {
					reject(new Error('请求已取消'));
					return;
				}
				
				// 网络错误处理
				let errorMessage = '网络请求失败';
				if (err.errMsg.includes('timeout')) {
					errorMessage = '请求超时，请检查网络连接';
				} else if (err.errMsg.includes('network')) {
					errorMessage = '网络连接失败，请检查网络设置';
				}
				
				if (options.showError !== false) {
					uni.showToast({ 
						title: errorMessage, 
						icon: 'none',
						duration: 2000
					});
				}
				reject(err);
			},
			complete: () => {
				// 移除请求
				requestQueue.delete(requestId);
				// 隐藏加载状态
				if (options.showLoading !== false) {
					uni.hideLoading();
				}
			}
		});
	});
};

/**
 * 取消所有请求
 */
export const cancelAllRequests = () => {
	requestQueue.forEach((_, key) => {
		requestQueue.set(key, false);
	});
	requestQueue.clear();
};

/**
 * 快捷方法：GET请求
 * @param {string} url - 请求地址
 * @param {Object} params - 请求参数
 * @param {Object} options - 其他选项
 * @returns {Promise}
 */
export const get = (url, params = {}, options = {}) => {
	return request({
		url,
		method: 'GET',
		data: params,
		...options
	});
};

/**
 * 快捷方法：POST请求
 * @param {string} url - 请求地址
 * @param {Object} data - 请求数据
 * @param {Object} options - 其他选项
 * @returns {Promise}
 */
export const post = (url, data = {}, options = {}) => {
	return request({
		url,
		method: 'POST',
		data,
		...options
	});
};

/**
 * 快捷方法：PUT请求
 * @param {string} url - 请求地址
 * @param {Object} data - 请求数据
 * @param {Object} options - 其他选项
 * @returns {Promise}
 */
export const put = (url, data = {}, options = {}) => {
	return request({
		url,
		method: 'PUT',
		data,
		...options
	});
};

/**
 * 快捷方法：DELETE请求
 * @param {string} url - 请求地址
 * @param {Object} params - 请求参数
 * @param {Object} options - 其他选项
 * @returns {Promise}
 */
export const del = (url, params = {}, options = {}) => {
	return request({
		url,
		method: 'DELETE',
		data: params,
		...options
	});
};