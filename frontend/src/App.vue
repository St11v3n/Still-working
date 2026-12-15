<script setup lang="ts">

import {useAuth} from "@/composables/useAuth"
const {user, logout } = useAuth()

</script>


<template>
  <div>
    <header>
      <nav class="?">
        <a>Still-working</a>
        <div>
          <RouterLink class="?" to="/users">Users</RouterLink>
        </div>
        <div v-if="!user">
          <RouterLink class="?" to="/register">Sign up</RouterLink>
          <RouterLink class="?" to="/login">Log In</RouterLink>
        </div>
        <div v-else-if="user">  
          <button type="button" @click="logout">Log Out</button>
        </div>
      </nav>
    </header>
    <main>
      <RouterView/>
    </main>
  </div>
</template>

<style scoped></style>
