<template>
  <div>
    <h1>정책 목록</h1>
    <PolicyTable :policies="policies" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import PolicyTable from '../components/PolicyTable.vue'

const policies = ref([])

onMounted(async () => {
  try {
    const res = await axios.get('http://localhost:8000/api/policies')
    policies.value = res.data
  } catch (e) {
    console.error(e)
  }
})
</script>
