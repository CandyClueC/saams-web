// 导航守卫，处理登录状态和页面访问权限

// 检查是否登录
export const isLoggedIn = () => {
	const token = uni.getStorageSync('token');
	return !!token;
};

// 检查页面是否需要登录
export const requiresAuth = (url) => {
	// 需要登录的页面路径
	const authPages = [
		'/pages/workspace/workspace',
		'/pages/workspace/my-registration',
		'/pages/workspace/my-achievement',
		'/pages/profile/edit',
		'/pages/admin/user-list',
		'/pages/achievement/submit',
		'/pages/achievement/audit-list'
	];
	
	return authPages.some(page => url.startsWith(page));
};

// 导航拦截
export const navigateTo = (options) => {
	const url = typeof options === 'string' ? options : options.url;
	
	// 检查是否需要登录
	if (requiresAuth(url) && !isLoggedIn()) {
		uni.showModal({
			title: '需要登录',
			content: '该功能需要登录后才能使用',
			success: (res) => {
				if (res.confirm) {
					uni.navigateTo({ url: '/pages/login/login' });
				}
			}
		});
		return;
	}
	
	// 正常跳转
	if (typeof options === 'string') {
		uni.navigateTo({ url });
	} else {
		uni.navigateTo(options);
	}
};

// 重定向到登录页
export const redirectToLogin = () => {
	uni.redirectTo({ url: '/pages/login/login' });
};

// 带参数的页面跳转
export const navigateWithParams = (url, params) => {
	const queryString = Object.keys(params)
		.map(key => `${key}=${encodeURIComponent(params[key])}`)
		.join('&');
	const fullUrl = `${url}?${queryString}`;
	navigateTo(fullUrl);
};