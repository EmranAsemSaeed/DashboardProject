<template>
  <div id="app" class="flex justify-start   min-h-screen">
    <Sidebar />
    <main class="pl-60 ml-10 ">
      <router-view />
    </main>
    <ToastContainer />
  </div>
</template>

<script>
import Sidebar from '@/components/layout/Sidebar.vue'
import ToastContainer from '@/components/layout/ToastContainer.vue'
import '@fortawesome/fontawesome-free/css/all.min.css'


export default {
  components: {
    Sidebar,
    ToastContainer
  },
  created() {
    this.$store.dispatch('theme/initTheme')
    this.$store.dispatch('volunteers/initDemoData')
    this.$store.dispatch('events/initDemoData')
    this.$store.dispatch('matches/initDemoData')
    this.$store.dispatch('activities/initDemoData')
  }
}

</script>
