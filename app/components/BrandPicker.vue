<template>
  <div class="min-h-screen bg-background">
    <!-- Header -->
    <div class="border-b bg-white px-6 py-4">
      <div class="flex items-center justify-between">
        <div class="text-center flex-1">
          <h1 class="text-xl font-semibold">Add Brands</h1>
          <p class="text-sm text-muted-foreground">
            Select the brands you want to assign to the current product
          </p>
        </div>
        <Button>CONFIRM</Button>
      </div>
    </div>

    <div class="flex h-[calc(100vh-80px)]">
      <!-- Left Sidebar - Brand Series Filter -->
      <aside class="w-64 border-r bg-white overflow-y-auto">
        <div class="p-4">
          <div class="space-y-2">
            <div v-for="_series in brandSeries" :key="_series.code" class="flex items-center space-x-2">
              <Checkbox
                  :id="_series.code"
                  @update:model-value="handleSeriesToggle(_series)"
              />
              <label
                  :for="_series.code"
                  class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {{ _series.label }}
              </label>
            </div>
          </div>
        </div>
      </aside>

      <!-- Main Content Area -->
      <main class="flex-1 overflow-hidden flex flex-col">
        <!-- Search Filters -->
        <div class="bg-white border-b p-4">
          <div class="gap-4 mb-4">
            <div class="relative">
              <Search class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                  v-model="filters.label"
                  placeholder="Search by name ..."
                  class="pl-9"
              />
            </div>
          </div>
        </div>

        <!-- Table Content -->
        <div class="flex-1 overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead class="w-12" />
                <TableHead>Code</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Series</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-for="brand in filteredBrands" :key="brand.code" class="cursor-pointer hover:bg-muted/50">
                <TableCell>
                  <Checkbox
                      :default-value="selectedBrands.find((b: ReferenceEntityRecord) => b.code === brand.code) ? true : false"
                      @update:model-value="handleSelectBrand(brand.code)"
                  />
                </TableCell>
                <TableCell>{{ brand.code }}</TableCell>
                <TableCell>{{ brand.values?.label?.at(0)?.data ?? '' }}</TableCell>
                <TableCell>{{ brand.values?.series?.at(0)?.data ?? '' }}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </main>

      <!-- Right Sidebar - Selected Items -->
      <aside class="w-80 border-l bg-white overflow-y-auto">
        <div class="p-4">
          <h2 class="font-semibold mb-4">CART</h2>
          <div class="space-y-4">
            <div
                v-for="item in selectedBrands"
                :key="item.code"
                class="relative border rounded-lg p-4"
            >
              <div class="flex justify-center mb-2">
                <img :src="`https://storage.googleapis.com/akecld-prd-pim-saas-fsan-mc-europe-west1/srnt-program-x/media/cache/preview/${item.values?.image?.at(0)?.data ?? ''}`" alt="" class="w-auto" />
              </div>

              <p class="text-center text-sm font-medium">{{ item.values?.label?.at(0)?.data ?? '' }}</p>
              <p class="text-center text-xs text-muted-foreground">{{ item.code }}</p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Search } from 'lucide-vue-next'
import type {Product, ReferenceEntityRecord} from "@schally/node-akeneo-api-client";

interface Series {
  code: string;
  label: string;
}

const brandSeries = await $fetch<Series[]>('/api/brand-series');
const filters = ref<{label: string, series: string[]}>({
  label: '',
  series: []
})
const brands = await $fetch('/api/brands');
const product = await $fetch<Product>(`/api/product/${useRoute().query['product[uuid]']}`);
const selectedBrandCodes: string[] = (product.values.brands?.at(0)?.data as string[]) ?? [];

const selectedBrands = ref<ReferenceEntityRecord[]>(
  brands.filter((brand: ReferenceEntityRecord) => selectedBrandCodes.includes(brand.code))
);
const filteredBrands = ref<ReferenceEntityRecord[]>(brands);

const handleSeriesToggle = (_series: Series) => {
  if (filters.value.series.includes(_series.code)) {
    filters.value.series = filters.value.series.filter((code: string) => code !== _series.code);
  } else {
    filters.value.series.push(_series.code);
  }
}

const handleSelectBrand = (brandCode: string) => {
  // Logic to add/remove brand from selectedBrands
  if (selectedBrands.value.find((b: ReferenceEntityRecord) => b.code === brandCode)) {
    // Remove brand
    selectedBrands.value = selectedBrands.value.filter((b: ReferenceEntityRecord) => b.code !== brandCode);
  } else {
    // Add brand
    const brandToAdd = brands.find((b: ReferenceEntityRecord) => b.code === brandCode);
    if (brandToAdd) {
      selectedBrands.value.push(brandToAdd);
    }
  }
}

watch(() => filters, () => {
  filteredBrands.value = brands.filter((brand: ReferenceEntityRecord) => {
    const matchesLabel = (brand.values?.label?.at(0)?.data as string ?? '').toLowerCase().includes(filters.value.label.toLowerCase());
    const matchesSeries = filters.value.series.length === 0 || (brand.values.series && filters.value.series.includes((brand.values?.series?.at(0)?.data as string ?? '')));
    return matchesLabel && matchesSeries;
  });
}, { deep: true });
</script>
