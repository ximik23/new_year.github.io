<template>
  <div class="flex justify-center">
    <h1>Работает?</h1>
    <Card class="max-w-sm w-full">
      <template #title>Pro Subscription</template>
      <template #subtitle>Everything you need to scale your workflow</template>
      <template #content>
        <p>
          Get unlimited access to all features, priority support, and advanced
          analytics to help your team grow faster.
        </p>
      </template>
      <template #footer>
        <div class="flex flex-col gap-4">
          <span class="text-lg font-medium">$29 / month</span>
          <Button class="w-full">Upgrade</Button>
        </div>
      </template>
    </Card>
  </div>
</template>

<script setup>
import Button from "primevue/button";
import Card from "primevue/card";
</script>