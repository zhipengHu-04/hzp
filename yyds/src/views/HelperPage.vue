<template>
  <main class="page-tight">
    <div class="page-header-v2" style="border-bottom: none;">
      <button class="back-btn" @click="$router.back()"><i class="fas fa-chevron-left"></i></button>
      <div class="page-title-v2">{{ title }}</div>
    </div>

    <div class="content" style="padding-top: 20px;">
      <!-- 客服中心 -->
      <div v-if="type === 'service'" class="card" style="padding: 24px 20px; animation: fadeUp 0.5s ease-out;">
        <div style="text-align: center; padding: 10px 0 24px;">
          <div style="width: 72px; height: 72px; border-radius: 50%; background: linear-gradient(135deg, #FF6B35 0%, #FF8F5A 100%); display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; color: #fff; font-size: 28px; box-shadow: 0 4px 16px rgba(255,107,53,0.3); animation: float 3s ease-in-out infinite;">
            <i class="fas fa-headset"></i>
          </div>
          <h2 style="font-size: 18px; margin-bottom: 4px;">客服中心</h2>
          <p style="color: var(--text-light); font-size: 13px;">遇到问题？我们随时为您服务</p>
        </div>
        <div style="display: flex; flex-direction: column; gap: 14px;">
          <div class="card" style="padding: 16px; margin: 0; display: flex; align-items: center; gap: 14px; cursor: pointer; transition: all 0.2s ease;" @click="showToast('正在为您接入在线客服...')" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">
            <div style="width: 44px; height: 44px; border-radius: 12px; background: var(--accent-light); display: flex; align-items: center; justify-content: center; color: var(--accent); font-size: 18px;">
              <i class="fas fa-comments"></i>
            </div>
            <div style="flex: 1;">
              <div style="font-weight: 600; font-size: 15px; margin-bottom: 2px;">在线客服</div>
              <div style="font-size: 12px; color: var(--text-light);">工作日 9:00 - 22:00</div>
            </div>
            <i class="fas fa-chevron-right" style="color: var(--text-light); font-size: 12px;"></i>
          </div>
          <div class="card" style="padding: 16px; margin: 0; display: flex; align-items: center; gap: 14px;">
            <div style="width: 44px; height: 44px; border-radius: 12px; background: var(--gold-light); display: flex; align-items: center; justify-content: center; color: var(--gold); font-size: 18px;">
              <i class="fas fa-phone-alt"></i>
            </div>
            <div style="flex: 1;">
              <div style="font-weight: 600; font-size: 15px; margin-bottom: 2px;">客服热线</div>
              <div style="font-size: 12px; color: var(--text-light);">400-888-6666</div>
            </div>
            <i class="fas fa-chevron-right" style="color: var(--text-light); font-size: 12px;"></i>
          </div>
          <div class="card" style="padding: 16px; margin: 0; display: flex; align-items: center; gap: 14px;">
            <div style="width: 44px; height: 44px; border-radius: 12px; background: #E8F7E0; display: flex; align-items: center; justify-content: center; color: var(--success); font-size: 18px;">
              <i class="fas fa-envelope"></i>
            </div>
            <div style="flex: 1;">
              <div style="font-weight: 600; font-size: 15px; margin-bottom: 2px;">意见反馈</div>
              <div style="font-size: 12px; color: var(--text-light);">support@elmfood.com</div>
            </div>
            <i class="fas fa-chevron-right" style="color: var(--text-light); font-size: 12px;"></i>
          </div>
        </div>
        <div style="margin-top: 20px; padding: 14px; background: var(--bg); border-radius: var(--radius-xs); font-size: 13px; color: var(--text-light); line-height: 1.6;">
          <i class="fas fa-lightbulb" style="color: var(--gold); margin-right: 6px;"></i> 如遇订单问题，请提供订单号以便快速处理
        </div>
      </div>

      <!-- 隐私政策 -->
      <div v-if="type === 'privacy'" class="card" style="padding: 24px 20px; animation: fadeUp 0.5s ease-out;">
        <div style="text-align: center; padding: 10px 0 24px;">
          <div style="width: 72px; height: 72px; border-radius: 50%; background: linear-gradient(135deg, #52C41A 0%, #7ED957 100%); display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; color: #fff; font-size: 28px; box-shadow: 0 4px 16px rgba(82,196,26,0.3); animation: float 3s ease-in-out infinite;">
            <i class="fas fa-shield-alt"></i>
          </div>
          <h2 style="font-size: 18px; margin-bottom: 4px;">隐私政策</h2>
          <p style="color: var(--text-light); font-size: 13px;">我们非常重视您的隐私安全</p>
        </div>
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <div v-for="(item, idx) in privacyItems" :key="idx" style="padding: 16px; background: var(--bg); border-radius: var(--radius-xs);">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
              <div style="width: 28px; height: 28px; border-radius: 50%; background: var(--accent-light); color: var(--accent); display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700;">{{ idx + 1 }}</div>
              <div style="font-weight: 600; font-size: 15px;">{{ item.title }}</div>
            </div>
            <div style="font-size: 13px; color: var(--text-secondary); line-height: 1.7; padding-left: 38px;">{{ item.content }}</div>
          </div>
        </div>
      </div>

      <!-- 关于我们 -->
      <div v-if="type === 'about'" class="card" style="padding: 24px 20px; animation: fadeUp 0.5s ease-out;">
        <div style="text-align: center; padding: 10px 0 24px;">
          <div style="width: 72px; height: 72px; border-radius: 20px; background: linear-gradient(135deg, #1A1A1A 0%, #3A3A3A 100%); display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; color: #fff; font-size: 28px; font-weight: 700; box-shadow: 0 4px 16px rgba(0,0,0,0.2); animation: float 3s ease-in-out infinite;">
            美食
          </div>
          <h2 style="font-size: 20px; margin-bottom: 4px; font-weight: 700;">移动点餐系统</h2>
          <p style="color: var(--text-light); font-size: 13px;">v1.0.0 · 演示版本</p>
        </div>
        <div style="display: flex; flex-direction: column; gap: 14px;">
          <div class="card" style="padding: 16px; margin: 0; display: flex; align-items: center; gap: 14px;">
            <div style="width: 44px; height: 44px; border-radius: 12px; background: var(--accent-light); display: flex; align-items: center; justify-content: center; color: var(--accent); font-size: 18px;">
              <i class="fas fa-code"></i>
            </div>
            <div>
              <div style="font-weight: 600; font-size: 15px; margin-bottom: 2px;">技术栈</div>
              <div style="font-size: 12px; color: var(--text-light);">Vue 3 / Vite / Vant / Pinia</div>
            </div>
          </div>
          <div class="card" style="padding: 16px; margin: 0; display: flex; align-items: center; gap: 14px;">
            <div style="width: 44px; height: 44px; border-radius: 12px; background: var(--gold-light); display: flex; align-items: center; justify-content: center; color: var(--gold); font-size: 18px;">
              <i class="fas fa-server"></i>
            </div>
            <div>
              <div style="font-weight: 600; font-size: 15px; margin-bottom: 2px;">后端</div>
              <div style="font-size: 12px; color: var(--text-light);">SpringBoot / MyBatis / MySQL</div>
            </div>
          </div>
          <div class="card" style="padding: 16px; margin: 0; display: flex; align-items: center; gap: 14px;">
            <div style="width: 44px; height: 44px; border-radius: 12px; background: #E8F7E0; display: flex; align-items: center; justify-content: center; color: var(--success); font-size: 18px;">
              <i class="fas fa-check-circle"></i>
            </div>
            <div>
              <div style="font-weight: 600; font-size: 15px; margin-bottom: 2px;">功能</div>
              <div style="font-size: 12px; color: var(--text-light);">商家浏览 / 购物车 / 订单管理 / 收藏</div>
            </div>
          </div>
        <div class="card" style="padding: 16px; margin: 0; display: flex; align-items: center; gap: 14px;">
            <div style="width: 44px; height: 44px; border-radius: 12px; background: #FFF5E6; display: flex; align-items: center; justify-content: center; color: var(--gold); font-size: 18px;">
              <i class="fas fa-hands-helping"></i>
            </div>
            <div>
              <div style="font-weight: 600; font-size: 15px; margin-bottom: 2px;">鸣谢</div>
              <div style="font-size: 12px; color: var(--text-light);">感谢Java二班第四组提供的技术支持与帮助</div>
            </div>
          </div>
        </div>
        <div style="margin-top: 24px; text-align: center; font-size: 12px; color: var(--text-light);">
          <p>仅供学习和演示使用，非商业产品</p>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { showToast } from 'vant';

const route = useRoute();
const type = route.query.type || 'about';

const title = computed(() => {
  const map = { service: '客服中心', privacy: '隐私设置', about: '关于我们' };
  return map[type] || '帮助';
});

const privacyItems = [
  { title: '信息收集', content: '我们仅收集为您提供服务所必需的个人信息，包括收货地址、联系方式等。' },
  { title: '信息使用', content: '您的信息仅用于订单配送、客户服务及平台优化，不会出售给第三方。' },
  { title: '信息保护', content: '我们采用行业标准的加密技术保护您的数据安全。' },
  { title: '注销账号', content: '您可随时联系客服申请注销账号，注销后相关数据将在 30 天内清除。' }
];
</script>
