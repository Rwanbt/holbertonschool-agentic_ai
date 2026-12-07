<template>
  <p class="px-4 py-2 flex flex-row justify-center items-center gap-2 text-xs text-violet-300 rounded-full border border-violet-500/20 bg-violet-500/10">
    <span
      aria-hidden="true"
      class="block text-[8px]"
    >✦</span>
    <slot />
    <span
      aria-hidden="true"
      class="block text-[8px]"
    >✦</span>
  </p>
</template>
