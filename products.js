// VAULT Games - Products from Supabase

const vaultDB = window.supabase.createClient(
  'https://iruioquwdggaptcblddm.supabase.co',
  'sb_publishable_j9DI9l0rN0NRGlEvdT9aoA_CWCvmnnb'
);

async function loadProducts() {
  const { data, error } = await vaultDB
    .from('products')
    .select('id, slug, name, kind, image_url')
    .eq('is_active', true)
    .order('sort_order');

  if (error) {
    console.error('Products loading failed:', error.message);
    return;
  }

  console.log('VAULT Products:', data);
}

loadProducts();
