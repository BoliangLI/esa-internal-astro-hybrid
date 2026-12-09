<script setup>
import { ref } from "vue";
const count = ref(0);
</script>

<template><button type="button" @click="count++">Vue +1 · {{ count }}</button></template>
