<template>
  <table border="1" cellpadding="5" cellspacing="0">
    <thead>
      <tr>
        <th>정책 ID</th>
        <th>정책명</th>
        <th>내용</th>
        <th>시행일자</th>
        <th>평가일자</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="policy in policies" :key="policy.id">
        <td>{{ policy.id }}</td>
        <td>{{ policy.name }}</td>
        <td>{{ policy.content }}</td>
        <td>{{ policy.start_date }}</td>
        <td>{{ policy.evaluation_date }}</td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  policies: {
    type: Array,
    required: true,
  },
})
</script>
