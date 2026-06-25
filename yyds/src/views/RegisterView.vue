<template>
  <main class="page-tight">
    <div class="auth-page-v2">
      <div class="auth-logo-v2">美食</div>
      <div class="auth-title-v2">创建账号</div>

      <div class="auth-card-v2">
        <div class="input-group-v2">
          <div class="input-with-icon-v2">
            <i class="fas fa-user"></i>
            <input type="text" class="input-field-v2" v-model="form.userId" placeholder="请输入用户名">
          </div>
        </div>
        <div class="input-group-v2">
          <div class="input-with-icon-v2">
            <i class="fas fa-mobile-alt"></i>
            <input type="tel" class="input-field-v2" v-model="form.phone" placeholder="请输入手机号">
          </div>
        </div>
        <div class="input-group-v2">
          <div class="input-with-icon-v2">
            <i class="fas fa-lock"></i>
            <input type="password" class="input-field-v2" v-model="form.password" placeholder="请输入密码">
          </div>
        </div>
        <div class="input-group-v2">
          <div class="input-with-icon-v2">
            <i class="fas fa-lock"></i>
            <input type="password" class="input-field-v2" v-model="form.confirmPassword" placeholder="确认密码">
          </div>
        </div>
        <button class="btn-primary-v2" style="margin-top: 8px;" @click="submit">注册</button>
        <div class="auth-link-v2">
          已有账号？<router-link to="/login">去登录</router-link>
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
const form = reactive({ userId: '', phone: '', password: '', confirmPassword: '' });

async function submit() {
  try {
    if (!form.userId || !form.phone || !form.password) {
      showToast('请完整填写注册信息');
      return;
    }
    if (form.password !== form.confirmPassword) {
      showToast('两次输入的密码不一致');
      return;
    }
    await userStore.register({ userId: form.userId, userName: form.userId, phone: form.phone, password: form.password });
    showToast('注册成功');
    router.replace('/');
  } catch (error) {
    showToast(error.message);
  }
}
</script>
