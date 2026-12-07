<script setup>
import { computed } from "vue";

const props = defineProps({
  first: {
    type: String,
    required: true,
  },
  second: {
    type: String,
    required: true,
  },
  level: {
    type: String,
    default: "h2",
  },
  large: {
    type: Boolean,
    default: false,
  },
});

const classes = computed(() => {
  if (props.level === "h1") {
    return "text-5xl md:text-7xl font-black tracking-tight leading-none";
  }
  if (props.large) {
    return "max-w-4xl text-5xl md:text-7xl font-black tracking-tight leading-none";
  }
  return "max-w-4xl text-4xl md:text-5xl font-black tracking-tight leading-none";
});
</script>

<template>
  <component
    :is="level"
    :class="classes"
  >
    {{ first }}
    <span class="block text-violet-300">{{ second }}</span>
  </component>
</template>
