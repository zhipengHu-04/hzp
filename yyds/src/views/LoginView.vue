<template>
  <main class="page-tight">
    <div class="auth-page-v2">
      <div class="auth-logo-v2">美食</div>
      <div class="auth-title-v2">欢迎回来</div>

      <div class="auth-card-v2">
        <div class="input-group-v2">
          <div class="input-with-icon-v2">
            <i class="fas fa-user"></i>
            <input type="text" class="input-field-v2" v-model="form.userId" placeholder="请输入用户名/手机号">
          </div>
        </div>
        <div class="input-group-v2">
          <div class="input-with-icon-v2">
            <i class="fas fa-lock"></i>
            <input type="password" class="input-field-v2" v-model="form.password" placeholder="请输入密码">
          </div>
        </div>
        <div class="input-group-v2" style="display: flex; align-items: center; gap: 10px;">
          <input type="text" class="input-field-v2" v-model="form.captcha" placeholder="验证码" style="flex: 1;">
          <button class="captcha-code" type="button" @click="userStore.refreshCaptcha" style="width: 90px; height: 44px; border-radius: 8px; background: #172018; color: #fff; font-weight: 800; letter-spacing: 2px; border: none;">{{ userStore.captcha }}</button>
        </div>
        <button class="btn-primary-v2" style="margin-top: 8px;" @click="submit">登录</button>
        <div class="auth-link-v2">
          还没有账号？<router-link to="/register">立即注册</router-link>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { reactive } from 'vue';
import { useRouter } from 'vue-router';
import { showToast } from 'vant';
import { useUserStore } from '../stores/user';

const router = useRouter();
const userStore = useUserStore();
const form = reactive({ userId: '13800138000', password: '123456', captcha: '' });

async function submit() {
  try {
    await userStore.login(form);
    showToast('登录成功');
    router.replace('/');
  } catch (error) {
    showToast(error.message);
  }
}
</script>
