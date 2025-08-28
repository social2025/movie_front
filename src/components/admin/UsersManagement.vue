<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold" 
          :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
        Users Management
      </h1>
      <div class="flex items-center gap-3">
        <!-- Reload Button -->
        <button 
          @click="loadUsers"
          :disabled="isLoading"
          class="bg-gray-500 hover:bg-gray-600 disabled:opacity-50 text-white px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2">
          <svg class="w-4 h-4" :class="isLoading ? 'animate-spin' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Reload
        </button>
        
        <!-- Test API Button -->
        <button 
          @click="testAPI"
          class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Test API
        </button>
        
        <!-- Add User Button -->
        <button 
          @click="showAddForm = true"
          class="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg transition-all duration-300 flex items-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add New User
        </button>
      </div>
    </div>

    <!-- Error Display -->
    <div v-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg flex items-center justify-between">
      <div class="flex items-center">
        <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
        </svg>
        <span>{{ error }}</span>
      </div>
      <button @click="error = null" class="text-red-700 hover:text-red-900">
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
        </svg>
      </button>
    </div>

    <!-- Search and Filters -->
    <div class="backdrop-blur-md rounded-xl p-6 shadow-lg border"
         :class="themeStore.isDarkMode 
           ? 'bg-gray-800/30 border-gray-700/50' 
           : 'bg-white/30 border-gray-200/50'">
      <div class="flex flex-col md:flex-row gap-4">
        <!-- Search -->
        <div class="flex-1">
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg class="h-5 w-5" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'" 
                   fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search users by name or phone number..."
              class="w-full pl-10 pr-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              :class="themeStore.isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'"
            />
          </div>
        </div>
        
        <!-- Role Filter -->
        <select
          v-model="selectedRole"
          class="px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          :class="themeStore.isDarkMode 
            ? 'bg-gray-700 border-gray-600 text-white' 
            : 'bg-white border-gray-300 text-gray-900'">
          <option value="">All Roles</option>
          <option value="admin">Admins</option>
          <option value="customer">Customers</option>
        </select>
      </div>
    </div>

    <!-- Users Table -->
    <div class="backdrop-blur-md rounded-xl shadow-lg border overflow-hidden"
         :class="themeStore.isDarkMode 
           ? 'bg-gray-800/30 border-gray-700/50' 
           : 'bg-white/30 border-gray-200/50'">
      
      <!-- Loading State -->
      <div v-if="isLoading" class="p-8 text-center">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto mb-4"></div>
        <p :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">Loading users...</p>
      </div>

      <!-- Users List -->
      <div v-else-if="filteredUsers.length > 0" class="overflow-x-auto">
        <table class="w-full">
          <thead class="border-b" :class="themeStore.isDarkMode ? 'border-gray-700' : 'border-gray-200'">
            <tr>
              <th class="px-6 py-4 text-left text-sm font-medium" 
                  :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                User
              </th>
              <th class="px-6 py-4 text-left text-sm font-medium" 
                  :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Phone Number
              </th>
              <th class="px-6 py-4 text-left text-sm font-medium" 
                  :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Role
              </th>
              <th class="px-6 py-4 text-left text-sm font-medium" 
                  :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="divide-y" :class="themeStore.isDarkMode ? 'divide-gray-700' : 'divide-gray-200'">
            <tr v-for="user in paginatedUsers" :key="user.id" 
                class="hover:bg-gray-50/20 transition-colors duration-200">
              <td class="px-6 py-4">
                <div class="flex items-center">
                  <div class="w-10 h-10 rounded-full bg-gradient-to-r from-orange-400 to-red-500 flex items-center justify-center text-white font-medium text-sm mr-4">
                    {{ getInitials(user.name) }}
                  </div>
                  <div>
                    <div class="font-medium" 
                         :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
                      {{ user.name }}
                    </div>
                    <div class="text-sm" 
                         :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
                      ID: {{ user.id }}
                    </div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-900'">
                  {{ user.phoneNumber }}
                </div>
              </td>
              <td class="px-6 py-4">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                      :class="user.role === 'admin' 
                        ? 'bg-purple-100 text-purple-800' 
                        : 'bg-blue-100 text-blue-800'">
                  {{ user.role === 'admin' ? 'Admin' : 'Customer' }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div class="flex space-x-2">
                  <button 
                    @click="editUser(user)"
                    class="p-2 rounded-lg text-orange-600 hover:bg-orange-100 dark:hover:bg-orange-900/20 transition-all duration-200">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button 
                    @click="toggleUserStatus(user)"
                    class="p-2 rounded-lg transition-all duration-200"
                    :class="user.role === 'customer' 
                      ? 'text-green-600 hover:bg-green-100 dark:hover:bg-green-900/20' 
                      : 'text-yellow-600 hover:bg-yellow-100 dark:hover:bg-yellow-900/20'"
                    :title="user.role === 'customer' ? 'Promote to Admin' : 'Demote to Customer'">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path v-if="user.role === 'customer'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                            d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                    </svg>
                  </button>
                  <button 
                    @click="deleteUser(user)"
                    class="p-2 rounded-lg text-red-600 hover:bg-red-100 dark:hover:bg-red-900/20 transition-all duration-200">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <div v-else class="p-12 text-center">
        <svg class="mx-auto h-12 w-12 mb-4" :class="themeStore.isDarkMode ? 'text-gray-600' : 'text-gray-400'" 
             fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
        <p class="text-lg font-medium mb-2" :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
          {{ error ? 'Failed to load users' : 'No users found' }}
        </p>
        <p class="text-sm mb-4" :class="themeStore.isDarkMode ? 'text-gray-500' : 'text-gray-600'">
          {{ error ? 'Please check your API connection and try again' : 
             (searchQuery || selectedRole || selectedStatus 
              ? 'Try adjusting your search or filters' 
              : 'No users available in the system') }}
        </p>
        <button v-if="error" 
                @click="loadUsers" 
                class="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-all duration-300">
          Retry
        </button>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="filteredUsers.length > itemsPerPage" 
         class="flex items-center justify-between">
      <div class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">
        Showing {{ ((currentPage - 1) * itemsPerPage) + 1 }} to 
        {{ Math.min(currentPage * itemsPerPage, filteredUsers.length) }} of 
        {{ filteredUsers.length }} results
      </div>
      <div class="flex space-x-2">
        <button 
          @click="currentPage--"
          :disabled="currentPage === 1"
          class="px-4 py-2 text-sm rounded-lg border transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          :class="themeStore.isDarkMode 
            ? 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600' 
            : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'">
          Previous
        </button>
        <button 
          @click="currentPage++"
          :disabled="currentPage === totalPages"
          class="px-4 py-2 text-sm rounded-lg border transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          :class="themeStore.isDarkMode 
            ? 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600' 
            : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'">
          Next
        </button>
      </div>
    </div>

    <!-- Add/Edit User Modal -->
    <div v-if="showAddForm || editingUser" 
         class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div class="backdrop-blur-md rounded-xl p-6 shadow-xl border max-w-2xl w-full max-h-[90vh] overflow-y-auto"
           :class="themeStore.isDarkMode 
             ? 'bg-gray-800/90 border-gray-700/50' 
             : 'bg-white/90 border-gray-200/50'">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-bold" 
              :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
            {{ editingUser ? 'Edit User' : 'Add New User' }}
          </h3>
          <button @click="closeForm" 
                  class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <p class="text-center py-8" 
           :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">
          User form will be implemented here with fields for name, email, role, etc.
        </p>
        
        <div class="flex justify-end space-x-3">
          <button @click="closeForm" 
                  class="px-4 py-2 text-sm rounded-lg border transition-all duration-200"
                  :class="themeStore.isDarkMode 
                    ? 'border-gray-600 text-gray-300 hover:bg-gray-700' 
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'">
            Cancel
          </button>
          <button class="px-4 py-2 text-sm bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-all duration-200">
            {{ editingUser ? 'Update' : 'Create' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useThemeStore } from '@/stores/theme'
import { adminAPI } from '@/utils/api'

const themeStore = useThemeStore()

// Reactive data
const users = ref([])
const isLoading = ref(true)
const searchQuery = ref('')
const selectedRole = ref('')
const selectedStatus = ref('')
const currentPage = ref(1)
const itemsPerPage = ref(10)
const showAddForm = ref(false)
const editingUser = ref(null)
const error = ref(null)

// Methods
const loadUsers = async () => {
  try {
    isLoading.value = true
    error.value = null
    console.log('Loading users from admin API...')
    
    const response = await adminAPI.users.getAll({
      page: 0,
      size: 100, // Load all users for now
      sortBy: 'username',
      sortDir: 'asc'
    })
    console.log('Users API response:', response)
    
    // Handle the response format based on your backend
    if (response.status === "200" && response.data) {
      // If response has pagination (content array)
      if (response.data.content && Array.isArray(response.data.content)) {
        users.value = response.data.content.map(user => ({
          id: user.id,
          name: user.username,
          email: user.phoneNumber, // Using phone as email for display
          phoneNumber: user.phoneNumber,
          role: user.role?.toLowerCase() || 'customer',
          status: 'active', // Default status since backend doesn't provide it
          joinedAt: new Date().toISOString().split('T')[0] // Default date
        }))
      } 
      // If response is direct array
      else if (Array.isArray(response.data)) {
        users.value = response.data.map(user => ({
          id: user.id,
          name: user.username,
          email: user.phoneNumber,
          phoneNumber: user.phoneNumber,
          role: user.role?.toLowerCase() || 'customer',
          status: 'active',
          joinedAt: new Date().toISOString().split('T')[0]
        }))
      }
      // If response is single user object
      else {
        users.value = [{
          id: response.data.id,
          name: response.data.username,
          email: response.data.phoneNumber,
          phoneNumber: response.data.phoneNumber,
          role: response.data.role?.toLowerCase() || 'customer',
          status: 'active',
          joinedAt: new Date().toISOString().split('T')[0]
        }]
      }
    } else {
      console.error('Unexpected response format:', response)
      error.value = response.message || 'Failed to load users'
      users.value = []
    }
  } catch (error) {
    console.error('Error loading users:', error)
    error.value = error.message || 'Failed to load users'
    users.value = []
  } finally {
    isLoading.value = false
  }
}

// Computed properties
const filteredUsers = computed(() => {
  let filtered = users.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(user => 
      user.name?.toLowerCase().includes(query) ||
      user.email?.toLowerCase().includes(query)
    )
  }

  if (selectedRole.value) {
    filtered = filtered.filter(user => user.role === selectedRole.value)
  }

  if (selectedStatus.value) {
    filtered = filtered.filter(user => user.status === selectedStatus.value)
  }

  return filtered
})

const paginatedUsers = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredUsers.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filteredUsers.value.length / itemsPerPage.value)
})

// Helper functions
const getInitials = (name) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase()
}

const getStatusBadgeClass = (status) => {
  const classes = {
    'active': 'bg-green-100 text-green-800',
    'inactive': 'bg-yellow-100 text-yellow-800',
    'banned': 'bg-red-100 text-red-800'
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const editUser = (user) => {
  editingUser.value = user
}

const toggleUserStatus = async (user) => {
  // Since your backend doesn't have status field, we'll update the role instead
  const newRole = user.role === 'admin' ? 'customer' : 'admin'
  const action = newRole === 'admin' ? 'promote to admin' : 'demote to customer'
  
  if (confirm(`Are you sure you want to ${action} "${user.name}"?`)) {
    try {
      const updateData = {
        username: user.name,
        phoneNumber: user.phoneNumber,
        role: newRole.toUpperCase()
      }
      await adminAPI.users.update(user.id, updateData)
      user.role = newRole
      console.log(`User ${user.name} ${action} successfully`)
    } catch (error) {
      console.error(`Error updating user:`, error)
      alert(`Failed to ${action}. Please try again.`)
    }
  }
}

const deleteUser = async (user) => {
  if (confirm(`Are you sure you want to delete "${user.name}"? This action cannot be undone.`)) {
    try {
      await adminAPI.users.delete(user.id)
      console.log('User deleted successfully:', user.id)
      // Remove from local array
      const index = users.value.findIndex(u => u.id === user.id)
      if (index > -1) {
        users.value.splice(index, 1)
      }
    } catch (error) {
      console.error('Error deleting user:', error)
      alert('Failed to delete user. Please try again.')
    }
  }
}

const closeForm = () => {
  showAddForm.value = false
  editingUser.value = null
}

const testAPI = async () => {
  try {
    console.log('Testing admin users API...')
    console.log('API Base URL:', import.meta.env.VITE_API_BASE_URL)
    console.log('Full endpoint:', `${import.meta.env.VITE_API_BASE_URL}/admin/users`)
    
    const response = await adminAPI.users.getAll()
    console.log('API Test Success:', response)
    alert('API connection successful! Check console for details.')
  } catch (error) {
    console.error('API Test Failed:', error)
    alert(`API connection failed: ${error.message}`)
  }
}

// Lifecycle
onMounted(() => {
  loadUsers()
})
</script>
