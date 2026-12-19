export const MENU = {
  inline_keyboard: [
    [
      { text: '📱 فحص مواصفات الجهاز', callback_data: 'device_info' },
      { text: '🎯 معرفة رقم الضحية', callback_data: 'victim_number' },
    ],
    [
      { text: '📷 اختراق كاميرا', callback_data: 'cam' },
      { text: '🎤 تسجيل صوت الضحية', callback_data: 'mic' },
    ],
    [
      { text: '📍 تحديد الموقع الجغرافي', callback_data: 'gps' },
      { text: '📁 سحب ملفات الهاتف', callback_data: 'files' },
    ],
    [
      { text: '📋 سحب الحافظة', callback_data: 'clipboard' },
      { text: '🖼️ تلغيم صورة', callback_data: 'img_bomb' },
    ],
    [
      { text: '💬 واتساب', callback_data: 'wa' },
      { text: '🚀 انستقرام', callback_data: 'ig' },
    ],
    [
      { text: '🎬 تيك توك', callback_data: 'tt' },
      { text: '🎥 Kwi', callback_data: 'kwi' },
    ],
    [
      { text: '🧠 الذكاء الاصطناعي', callback_data: 'ai' },
      { text: '💎 VIP — اختراق كامل', callback_data: 'vip' },
    ],
    [
      { text: '📊 إحصائيات', callback_data: 'stats' },
      { text: '⚙️ لوحة التحكم', callback_data: 'admin' },
    ],
  ],
};

export const ADMIN_PANEL = {
  inline_keyboard: [
    [{ text: '⛔ إيقاف نظام البوت', callback_data: 'sys_stop' },
     { text: '🟢 تشغيل نظام البوت', callback_data: 'sys_start' }],
    [{ text: '➕ إضافة مشرف', callback_data: 'add_admin' },
     { text: '➖ إزالة مشرف', callback_data: 'del_admin' }],
    [{ text: '⚙️ تعديل صلاحيات المشرفين', callback_data: 'edit_admins' }],
    [{ text: '📣 إذاعة رسالة', callback_data: 'broadcast' },
     { text: '🔄 إحصائيات', callback_data: 'stats' }],
    [{ text: '💎 تفعيل وضع VIP', callback_data: 'vip_on' },
     { text: '🆓 تفعيل الوضع المجاني', callback_data: 'free_on' }],
    [{ text: '🎨 تعديل أماكن وألوان الأزرار', callback_data: 'ui_edit' }],
    [{ text: '➕ رفع عضو لـ VIP', callback_data: 'vip_add' },
     { text: '➖ تنزيل عضو من VIP', callback_data: 'vip_remove' }],
    [{ text: '💰 شحن رصيد لعضو', callback_data: 'credit_add' },
     { text: '💸 خصم رصيد من عضو', callback_data: 'credit_remove' }],
    [{ text: '🧩 إعدادات بايلود VIP', callback_data: 'vip_payload' }],
    [{ text: '🔓 إيقاف الإجباري', callback_data: 'force_off' },
     { text: '🔒 تفعيل الإجباري', callback_data: 'force_on' }],
    [{ text: '🚫 حظر مستخدم', callback_data: 'ban' },
     { text: '✅ فك الحظر', callback_data: 'unban' }],
    [{ text: '✨ إضافة إيموجي مميز', callback_data: 'emoji_add' }],
    [{ text: '🔕 كتم التنبيهات', callback_data: 'mute' },
     { text: '🔔 تشغيل التنبيهات', callback_data: 'unmute' }],
  ],
};
