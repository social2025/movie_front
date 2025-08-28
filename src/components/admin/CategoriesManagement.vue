<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold" :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
        Categories Management
      </h1>
      <button @click="openAddCategory" class="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg transition-all duration-300 flex items-center gap-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        Add New Category
      </button>
    </div>

    <div class="backdrop-blur-md rounded-xl p-6 shadow-lg border"
         :class="themeStore.isDarkMode ? 'bg-gray-800/30 border-gray-700/50' : 'bg-white/30 border-gray-200/50'">
      <div v-if="isLoading" class="text-center py-12">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500 mx-auto mb-4"></div>
        <p :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">Loading categories...</p>
      </div>
      <div v-else-if="error" class="text-center py-12">
        <p class="text-red-500 mb-4">{{ error }}</p>
        <button @click="loadCategories" class="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg">Try Again</button>
      </div>
      <div v-else>
        <table class="min-w-full divide-y divide-gray-200">
          <thead>
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium uppercase"
                  :class="themeStore.isDarkMode ? 'text-gray-300 bg-gray-900' : 'text-gray-700 bg-gray-100'">
                Name
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium uppercase"
                  :class="themeStore.isDarkMode ? 'text-gray-300 bg-gray-900' : 'text-gray-700 bg-gray-100'">
                Image
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium uppercase"
                  :class="themeStore.isDarkMode ? 'text-gray-300 bg-gray-900' : 'text-gray-700 bg-gray-100'">
                Movie Count
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium uppercase"
                  :class="themeStore.isDarkMode ? 'text-gray-300 bg-gray-900' : 'text-gray-700 bg-gray-100'">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="category in categories" :key="category.id"
                :class="themeStore.isDarkMode ? 'bg-gray-800' : 'bg-white'">
              <td class="px-6 py-4" :class="themeStore.isDarkMode ? 'text-gray-100' : 'text-gray-900'">{{ category.name }}</td>
              <td class="px-6 py-4">
                <img :src="category.imageUrl" alt="Category Image" class="h-10 w-16 object-cover rounded-lg" />
              </td>
              <td class="px-6 py-4" :class="themeStore.isDarkMode ? 'text-gray-100' : 'text-gray-900'">{{ category.movieCount }}</td>
              <td class="px-6 py-4">
                <button @click="editCategory(category)" class="px-3 py-1 bg-blue-500 text-white rounded-lg mr-2">Edit</button>
                <button @click="deleteCategory(category)" class="px-3 py-1 bg-red-500 text-white rounded-lg">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="categories.length === 0" class="text-center py-8 text-gray-400">No categories found.</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useThemeStore } from '@/stores/theme'
import { adminAPI } from '@/utils/api'

const themeStore = useThemeStore()
const categories = ref([])
const isLoading = ref(false)
const error = ref('')

const loadCategories = async () => {
  try {
    isLoading.value = true
    error.value = ''
    const response = await adminAPI.categories.getAll({ page: 0, size: 20, sortBy: 'name', sortDir: 'asc' })
    // Defensive: check for paginated structure
    if (response && response.data && Array.isArray(response.data.content)) {
      categories.value = response.data.content
    } else {
      categories.value = []
      error.value = 'No categories found or invalid response format.'
      console.warn('Categories response:', response)
    }
  } catch (err) {
    error.value = 'Failed to load categories. Please check your admin permissions.'
    categories.value = []
    console.error('Error loading categories:', err)
  } finally {
    isLoading.value = false
  }
}

const openAddCategory = () => {
  // TODO: Implement add category modal
  alert('Add category modal not implemented yet.')
}
const editCategory = (category) => {
  // TODO: Implement edit category modal
  alert('Edit category modal not implemented yet.')
}
const deleteCategory = (category) => {
  // TODO: Implement delete category logic
  alert('Delete category not implemented yet.')
}

onMounted(() => {
  loadCategories()
})
</script>
