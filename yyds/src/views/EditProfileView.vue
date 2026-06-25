<template>
  <main class="page page-tight">
    <div class="page-header-v2">
      <button class="back-btn" @click="$router.back()"><i class="fas fa-arrow-left"></i></button>
      <div class="page-title-v2">个人资料</div>
    </div>

    <div class="content" style="padding-top: 20px;">
      <div class="avatar-section" @click="showPicker = true">
        <div class="avatar-preview">
          <img v-if="isImageUrl" :src="form.userImg" class="avatar-img" @error="handleImgError">
          <span v-else>{{ form.userImg }}</span>
        </div>
        <div class="avatar-hint">点击更换头像</div>
      </div>

      <van-popup v-model:show="showPicker" position="bottom" :style="{ maxWidth: '480px', margin: '0 auto', left: '0', right: '0' }" round>
        <div style="padding: 20px 16px;">
          <div style="font-weight: 700; font-size: 16px; margin-bottom: 16px; text-align: center;">选择头像</div>

          <div style="display:flex;gap:8px;margin-bottom:16px;">
            <button class="picker-tab" :class="{ active: pickerTab === 'emoji' }" @click="pickerTab = 'emoji'">表情</button>
            <button class="picker-tab" :class="{ active: pickerTab === 'url' }" @click="pickerTab = 'url'">图片链接</button>
          </div>

          <div v-if="pickerTab === 'emoji'" class="emoji-grid">
            <button v-for="emoji in emojis" :key="emoji" class="emoji-item" :class="{ active: form.userImg === emoji }" @click="form.userImg = emoji; showPicker = false">{{ emoji }}</button>
          </div>

          <div v-else>
            <div style="font-size:12px;color:var(--text-light);margin-bottom:10px;">右键点击图片 → 复制图片地址，粘贴到下方输入框</div>
            <input v-model="urlInput" class="input-field-v2" placeholder="https://example.com/avatar.jpg" @keyup.enter="applyUrl">
            <button class="btn-primary-v2" style="margin-top:12px;" @click="applyUrl">确认</button>
          </div>
        </div>
      </van-popup>

      <div class="input-group-v2">
        <label class="field-label">昵称</label>
        <input v-model="form.userName" class="input-field-v2" placeholder="输入昵称" maxlength="20">
      </div>

      <div class="input-group-v2">
        <label class="field-label">手机号</label>
        <input :value="userStore.currentUser?.userId" class="input-field-v2" disabled style="opacity: 0.5;">
      </div>

      <div style="margin: 24px 0 12px; font-weight: 700; font-size: 15px;">修改密码（可选）</div>

      <div class="input-group-v2">
        <label class="field-label">当前密码</label>
        <input v-model="oldPassword" type="password" class="input-field-v2" placeholder="输入当前密码">
      </div>

      <div class="input-group-v2">
        <label class="field-label">新密码</label>
        <input v-model="form.password" type="password" class="input-field-v2" placeholder="输入新密码（留空不修改）">
      </div>

      <div class="input-group-v2">
        <label class="field-label">确认新密码</label>
        <input v-model="confirmPassword" type="password" class="input-field-v2" placeholder="再次输入新密码">
      </div>

      <button class="btn-primary-v2" style="margin-top: 24px;" @click="save" :disabled="saving">保存修改</button>
    </div>
  </main>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import { useRouter } from 'vue-router';
import { showToast, showDialog } from 'vant';
import { useUserStore } from '../stores/user';

const router = useRouter();
const userStore = useUserStore();

const emojis = ['😊', '😎', '🤩', '😺', '🦊', '🐼', '🐨', '🦁', '🌸', '🌻', '🍕', '🍔', '🌮', '🍣', '🎂', '🍩', '☕', '🧃', '⚽', '🎮', '🎸', '🚀', '🌈', '🌟'];

const showPicker = ref(false);
const pickerTab = ref('emoji');
const urlInput = ref('');
const oldPassword = ref('');
const confirmPassword = ref('');
const saving = ref(false);

const isImageUrl = computed(() => /^https?:\/\//.test(form.userImg));

function handleImgError() {
  showToast('图片加载失败，请检查链接是否可访问');
  form.userImg = '😊';
}

function applyUrl() {
  const url = urlInput.value.trim();
  if (!url) return;
  if (!/^https?:\/\//.test(url)) { showToast('请输入有效的图片链接'); return; }
  form.userImg = url;
  showPicker.value = false;
  urlInput.value = '';
}

const form = reactive({
  userName: userStore.currentUser?.userName || '',
  password: '',
  userImg: userStore.currentUser?.userImg || '😊',
  userSex: userStore.currentUser?.userSex || 1
});

async function save() {
  if (!form.userName.trim()) {
    showToast('请输入昵称');
    return;
  }

  saving.value = true;
  try {
    const payload = { ...form };
    if (form.password || confirmPassword.value) {
      if (!oldPassword.value) {
        showToast('请输入当前密码');
        saving.value = false;
        return;
      }
      if (form.password !== confirmPassword.value) {
        showToast('两次输入的新密码不一致');
        saving.value = false;
        return;
      }
      if (form.password.length < 6) {
        showToast('密码长度至少6位');
        saving.value = false;
        return;
      }
      payload.oldPassword = oldPassword.value;
    } else {
      delete payload.password;
    }
    await userStore.updateProfile(payload);
    showToast('保存成功');
    router.back();
  } catch (e) {
    showDialog({ title: '保存失败', message: e.message, confirmButtonText: '知道了' });
  } finally {
    saving.value = false;
  }
}
</script>

<style scoped>
.content { max-width: 480px; margin: 0 auto; }
.avatar-section { display: flex; flex-direction: column; align-items: center; padding: 20px 0 28px; cursor: pointer; }
.avatar-preview { width: 80px; height: 80px; border-radius: 50%; background: var(--gold-light); display: flex; align-items: center; justify-content: center; font-size: 40px; box-shadow: 0 4px 16px rgba(0,0,0,0.1); transition: transform 0.2s ease; overflow: hidden; }
.avatar-img { width: 100%; height: 100%; object-fit: cover; border-radius: 50%; }
.avatar-section:active .avatar-preview { transform: scale(0.95); }
.avatar-hint { font-size: 13px; color: var(--text-light); margin-top: 10px; }
.field-label { display: block; font-size: 13px; color: var(--text-secondary); margin-bottom: 6px; font-weight: 500; }
.picker-tab { flex: 1; padding: 8px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); font-size: 13px; font-weight: 500; color: var(--text-secondary); cursor: pointer; transition: all 0.2s ease; }
.picker-tab.active { background: var(--primary); color: #fff; border-color: var(--primary); }
.emoji-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; padding-bottom: 12px; }
.emoji-item { width: 100%; aspect-ratio: 1; border-radius: 12px; border: 2px solid transparent; background: var(--bg); font-size: 28px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s ease; }
.emoji-item.active { border-color: var(--gold); background: var(--gold-light); transform: scale(1.1); }
.emoji-item:active { transform: scale(0.9); }
</style>
