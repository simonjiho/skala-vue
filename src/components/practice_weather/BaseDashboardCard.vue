<template>
  <section class="base-card">
    <header v-if="$slots.header" class="base-card__header">
      <slot name="header"></slot>
    </header>
    <div class="base-card__body">
      <slot></slot>
    </div>
  </section>
</template>

<style scoped>
.base-card {
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  background: #f8fafc;
}

.base-card__header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 12px;
  font-size: 15px;
  font-weight: 700;
  color: #1f2937;
}

.base-card__body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
