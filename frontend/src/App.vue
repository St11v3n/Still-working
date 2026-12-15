<script setup lang="ts">

import {useAuth} from "@/composables/useAuth"
const {user /*, logout*/ } = useAuth()

</script>


<template>
  <div>
    <header>
      <nav class="?">
        <a>Still-working</a>
        <div>
          <RouterLink class="?" to="/users">Users</RouterLink>
          <RouterLink class="?" to="/register">Sign up</RouterLink>
          <RouterLink class="?" to="/login">Sign up</RouterLink>
        </div>
      </nav>
    </header>
    <main>
      <RouterView/>
    </main>
  </div>
  <h1>You did it!</h1>
  <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation
  </p>
</template>

<style scoped></style>
