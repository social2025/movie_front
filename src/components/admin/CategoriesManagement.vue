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
                <img 
                  :src="category.imageUrl || '/moviehub.png'" 
                  :alt="category.name"
                  class="h-10 w-16 object-cover rounded-lg" 
                  @error="$event.target.src = '/moviehub.png'"
                />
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

    <div v-if="showCategoryModal" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 w-full max-w-md relative">
        <h2 class="text-xl font-bold mb-4" :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
          {{ isEditMode ? 'Edit Category' : 'Add New Category' }}
        </h2>
        <form @submit.prevent="saveCategory" class="space-y-4">
          <div>
            <label class="block text-sm font-medium mb-1" :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">Name</label>
            <input v-model="categoryForm.name" type="text" class="w-full px-3 py-2 rounded border focus:ring-2 focus:ring-green-500" :class="themeStore.isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'" required />
          </div>
          <div>
            <label class="block text-sm font-medium mb-1" :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">Image</label>
            <Upload v-model:uploadedImageUrl="categoryForm.imageUrl" />
          </div>
          <div class="flex justify-end space-x-2 mt-4">
            <button type="button" @click="closeCategoryModal" class="px-4 py-2 rounded border" :class="themeStore.isDarkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'">Cancel</button>
            <button type="submit" class="px-4 py-2 rounded bg-green-500 text-white hover:bg-green-600">{{ isEditMode ? 'Update' : 'Create' }}</button>
          </div>
        </form>
        <button @click="closeCategoryModal" class="absolute top-2 right-2 p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useThemeStore } from '@/stores/theme'
import { adminAPI } from '@/utils/api'
import Upload from '../Upload.vue'

const themeStore = useThemeStore()
const categories = ref([])
const isLoading = ref(false)
const error = ref('')
const showCategoryModal = ref(false)
const isEditMode = ref(false)
const categoryForm = ref({
  id: null,
  name: '',
  imageUrl: ''
})

const loadCategories = async () => {
  try {
    isLoading.value = true
    error.value = ''
    
    // Your backend returns ApiResponse.success(categoryService.getAllCategories())
    // Expected structure: { "status": "success", "data": [...] }
    const response = await adminAPI.categories.getAll()
    console.log('Categories API response:', response)
    
    let categoriesData = []
    
    // Handle your backend response structure
    if (response && response.data && Array.isArray(response.data)) {
      // Direct array in data property
      categoriesData = response.data
    } else if (Array.isArray(response)) {
      // Direct array response
      categoriesData = response
    } else if (response && response.data && response.data.content && Array.isArray(response.data.content)) {
      // Paginated response (just in case)
      categoriesData = response.data.content
    } else {
      console.warn('Categories response not in expected format:', response)
      categoriesData = []
    }
    
    // Map the categories to ensure we have the required properties
    categories.value = categoriesData.map(category => ({
      id: category.id,
      name: category.name || 'Unnamed Category',
      imageUrl: category.imageUrl || '/moviehub.png', // Fallback image
      movieCount: category.movieCount || 0
    }))
    
    console.log('Loaded categories:', categories.value.length)
    
  } catch (err) {
    error.value = 'Failed to load categories. Please check your admin permissions.'
    categories.value = []
    console.error('Error loading categories:', err)
  } finally {
    isLoading.value = false
  }
}

function openAddCategory() {
  isEditMode.value = false
  categoryForm.value = { id: null, name: '', imageUrl: '' }
  showCategoryModal.value = true
}

function editCategory(category) {
  isEditMode.value = true
  categoryForm.value = { id: category.id, name: category.name, imageUrl: category.imageUrl || '' }
  showCategoryModal.value = true
}

function closeCategoryModal() {
  showCategoryModal.value = false
}

async function saveCategory() {
  if (!categoryForm.value.name.trim()) {
    alert('Category name is required')
    return
  }
  try {
    if (isEditMode.value) {
      await adminAPI.categories.update(categoryForm.value.id, {
        name: categoryForm.value.name.trim(),
        imageUrl: categoryForm.value.imageUrl || null
      })
      alert('Category updated successfully!')
    } else {
      await adminAPI.categories.create({
        name: categoryForm.value.name.trim(),
        imageUrl: categoryForm.value.imageUrl || null
      })
      alert('Category created successfully!')
    }
    closeCategoryModal()
    loadCategories()
  } catch (err) {
    alert('Failed to save category: ' + (err.message || 'Unknown error'))
  }
}

const deleteCategory = async (category) => {
  if (confirm(`Are you sure you want to delete "${category.name}"? This action cannot be undone.`)) {
    try {
      await adminAPI.categories.delete(category.id)
      alert('Category deleted successfully!')
      loadCategories() // Reload the list
    } catch (err) {
      console.error('Error deleting category:', err)
      alert('Failed to delete category: ' + (err.message || 'Unknown error'))
    }
  }
}

onMounted(() => {
  loadCategories()
})
</script>
