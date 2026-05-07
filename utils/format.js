// 格式化工具函数

/**
 * 格式化活动类型
 * @param {number} type - 活动类型编码
 * @returns {string} 活动类型名称
 */
export const formatActivityType = (type) => {
	const typeMap = {
		1: '讲座',
		2: '科研',
		3: '竞赛'
	};
	return typeMap[type] || '活动';
};

/**
 * 格式化活动状态
 * @param {number} status - 活动状态编码
 * @returns {string} 活动状态名称
 */
export const formatActivityStatus = (status) => {
	const statusMap = {
		0: '未开始',
		1: '进行中',
		2: '已结束'
	};
	return statusMap[status] || '未知';
};

/**
 * 格式化时间
 * @param {string} time - 时间字符串
 * @returns {string} 格式化后的时间
 */
export const formatTime = (time) => {
	if (!time) return '';
	return time.replace('T', ' ').substring(0, 16);
};

/**
 * 格式化日期
 * @param {string} date - 日期字符串
 * @returns {string} 格式化后的日期
 */
export const formatDate = (date) => {
	if (!date) return '';
	return date.substring(0, 10);
};

/**
 * 格式化数字（添加千分位）
 * @param {number} num - 数字
 * @returns {string} 格式化后的数字
 */
export const formatNumber = (num) => {
	if (num === undefined || num === null) return '0';
	return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

/**
 * 格式化文件大小
 * @param {number} bytes - 文件大小（字节）
 * @returns {string} 格式化后的文件大小
 */
export const formatFileSize = (bytes) => {
	if (bytes === 0) return '0 B';
	const k = 1024;
	const sizes = ['B', 'KB', 'MB', 'GB'];
	const i = Math.floor(Math.log(bytes) / Math.log(k));
	return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

/**
 * 格式化手机号（隐藏中间4位）
 * @param {string} phone - 手机号
 * @returns {string} 格式化后的手机号
 */
export const formatPhone = (phone) => {
	if (!phone || phone.length !== 11) return phone;
	return phone.substring(0, 3) + '****' + phone.substring(7);
};

/**
 * 格式化学号/工号
 * @param {string} id - 学号/工号
 * @returns {string} 格式化后的学号/工号
 */
export const formatId = (id) => {
	if (!id) return '未填写';
	return id;
};

/**
 * 格式化角色类型
 * @param {number} roleType - 角色类型编码
 * @returns {string} 角色类型名称
 */
export const formatRoleType = (roleType) => {
	return roleType === 1 ? '教师' : '学生';
};