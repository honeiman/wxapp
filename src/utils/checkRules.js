/*
 * @Description: 表单验证规则模块
 * @Version: 1.0.0
 * mikahuang
 */


//表单校验规则

// 身份证
export const isCardRule = /^[1-9]\d{5}(18|19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/;

// 统一信用识别号
export const unifiedCreditRule = /^(?:(?![IOZSV])[\dA-Z]){2}\d{6}(?:(?![IOZSV])[\dA-Z]){10}$/;

// 手机号
export const isPhone = /^1(3|4|5|6|7|8|9)\d{9}$/;

// 身份证后4位
export const idCardLastFour = /^[0-9]{3}[0-9|x|X]$/;