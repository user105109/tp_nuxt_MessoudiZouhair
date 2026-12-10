<template>
  <div>
    <ProductDetails v-if="product" :product="product" />
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'product'
})

const { id } = useRoute().params
const uri = `https://fakestoreapi.com/products/${id}`

const { data: product } = await useFetch(uri, { key: String(id) })

if (!product.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Product not found',
    fatal: true
  })
}
</script>
