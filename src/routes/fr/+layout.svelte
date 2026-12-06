<script>
  import {setContext} from 'svelte';
  setContext('lang', 'fr');
  import Header from '#lib/components/header/header.svelte';
  import Footer from '#lib/components/footer/footer.svelte';
  let { children } = $props();
</script>

<Header lang='fr'></Header>
{@render children()}
<Footer lang='fr'></Footer>