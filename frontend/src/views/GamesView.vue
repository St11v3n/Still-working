<script setup lang="ts">
import {ref} from "vue"
import {Game, GameSummary} from "@/types/Game"
import {gamesServices} from "@/services/games/gamesServices"

const selectedGameId = ref<string | null>(null)
const editing = ref(false)
const listVersion = ref(0)
const detailsVersion = ref(0)
const error = ref("")

//function selectGame(id: string) {
   // selectedGameId.value = id
    //editing.value = false
//}

//function addGame() {
    //selectedGameId
//}
</script>

<template>
    <main>
        <h1>Games</h1>
        <!--add button here to add game, siplay only to admin --->
        <p>
            <GamesList
            :key"listVersion"
            
            />
        </p>
    </main>
</template>