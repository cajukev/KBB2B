<script>
  import {setContext} from 'svelte';
  setContext('lang', 'en');
  import Header from '#lib/components/header/header.svelte';
  import Footer from '#lib/components/footer/footer.svelte';
  let { children } = $props();
</script>

<Header lang='en'></Header>
{@render children()}
<Footer lang='en'></Footer>
