<template>
  <input :id="id" type="text">
</template>

<script lang="ts" setup>
import flatpickr from 'flatpickr';
import {onMounted} from "vue";

const props = defineProps({
  id: {
    type: String,
    require: true
  },
  options: {
    type: Object,
    require: true
  }
})

onMounted(() => {
  if (props.id && props.options) {
    flatpickr(`#${props.id}`, props.options)
  }
})
</script>