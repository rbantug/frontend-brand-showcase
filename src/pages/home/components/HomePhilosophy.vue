<script setup lang="ts"></script>

<template>
  <section class="home-philosophy" aria-label="Philosophy">
    <div class="home-philosophy__inner">
      <h2 class="home-philosophy__headline">Beyond the Expected.</h2>
      <div class="home-philosophy__rule" aria-hidden="true"></div>
      <p class="home-philosophy__body">
        We create made-to-order chocolates that turn unexpected flavours into unique experiences.
        Thoughtfully crafted for each client, every creation is an opportunity to make someone feel
        truly special.
      </p>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '../../../assets/scss/variables' as *;

.home-philosophy {
  display: flex;
  min-height: 760px;
  margin-inline: calc(50% - 50vw);
  background: $color-rose;
  color: $color-cocoa;
}

.home-philosophy__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  padding: 4rem 1.5rem;
  text-align: center;
}

.home-philosophy__headline {
  order: 1;
  font-family: $font-family-display;
  font-size: 2rem;
  font-weight: 500;
  line-height: 1.12;
}

.home-philosophy__rule {
  order: 2;
  width: 56px;
  height: 3px;
  margin-block: 1rem;
  background: $color-terracotta;
}

.home-philosophy__body {
  order: 3;
  max-width: 327px;
  font-size: 1rem;
  line-height: 1.5;
}

@media (min-width: 48em) {
  .home-philosophy {
    min-height: 720px;
  }

  .home-philosophy__inner {
    flex-direction: row;
    align-items: flex-start;
    padding: 13.75rem 3rem 0;
    text-align: left;
  }

  .home-philosophy__headline {
    order: 3;
    flex: 310 1 0;
    min-width: 0;
    margin-top: 1.875rem;
    font-size: 2.75rem;
  }

  .home-philosophy__rule {
    order: 2;
    flex: none;
    width: 1px;
    height: 300px;
    margin: 0 25px 0 36px;
  }

  .home-philosophy__body {
    order: 1;
    flex: 300 1 0;
    min-width: 0;
    max-width: none;
    margin-top: 1.875rem;
    font-size: 1rem;
  }
}

@media (min-width: 64em) {
  .home-philosophy {
    min-height: 800px;
  }

  .home-philosophy__inner {
    padding: 13.75rem 6rem 0;
  }

  .home-philosophy__headline {
    flex-basis: 560px;
    margin-top: 0;
    font-size: 4.5rem;
  }

  .home-philosophy__rule {
    height: 360px;
    margin: 0 40px 0 104px;
  }

  .home-philosophy__body {
    flex-basis: 520px;
    margin-top: 1.25rem;
    font-size: 1.125rem;
    line-height: 1.55;
  }
}
</style>
