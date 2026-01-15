import 'package:flutter/material.dart';
import '../../../core/theme/app_theme.dart';

class StockCheckScreen extends StatefulWidget {
  const StockCheckScreen({super.key});

  @override
  State<StockCheckScreen> createState() => _StockCheckScreenState();
}

class _StockCheckScreenState extends State<StockCheckScreen>
    with SingleTickerProviderStateMixin {
  late TabController _tabController;
  final _searchController = TextEditingController();
  String _searchQuery = '';

  // Sample products
  final List<Map<String, dynamic>> _products = [
    {'name': 'Indomie Goreng Original', 'sku': 'INDOMIE-001', 'stock': 150, 'minStock': 20, 'category': 'Makanan Instan'},
    {'name': 'Aqua 600ml', 'sku': 'AQUA-600', 'stock': 5, 'minStock': 30, 'category': 'Minuman'},
    {'name': 'Minyak Goreng Bimoli 2L', 'sku': 'BIMOLI-2L', 'stock': 8, 'minStock': 10, 'category': 'Bahan Pokok'},
    {'name': 'Gula Pasir 1kg', 'sku': 'GULA-1KG', 'stock': 45, 'minStock': 15, 'category': 'Bahan Pokok'},
    {'name': 'Telur Ayam 1kg', 'sku': 'TELUR-1KG', 'stock': 0, 'minStock': 10, 'category': 'Bahan Pokok'},
    {'name': 'Rokok Gudang Garam', 'sku': 'GG-001', 'stock': 24, 'minStock': 10, 'category': 'Rokok'},
    {'name': 'Sabun Lifebuoy', 'sku': 'LIFEBUOY-001', 'stock': 3, 'minStock': 15, 'category': 'Peralatan Mandi'},
    {'name': 'Kecap ABC 135ml', 'sku': 'ABC-135', 'stock': 28, 'minStock': 10, 'category': 'Bumbu Dapur'},
  ];

  List<Map<String, dynamic>> get _allProducts {
    return _products
        .where((p) =>
            p['name'].toString().toLowerCase().contains(_searchQuery.toLowerCase()) ||
            p['sku'].toString().toLowerCase().contains(_searchQuery.toLowerCase()))
        .toList();
  }

  List<Map<String, dynamic>> get _lowStockProducts {
    return _allProducts
        .where((p) => p['stock'] > 0 && p['stock'] <= p['minStock'])
        .toList();
  }

  List<Map<String, dynamic>> get _outOfStockProducts {
    return _allProducts.where((p) => p['stock'] == 0).toList();
  }

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 3, vsync: this);
  }

  @override
  void dispose() {
    _tabController.dispose();
    _searchController.dispose();
    super.dispose();
  }

  Color _getStockColor(int stock, int minStock) {
    if (stock == 0) return AppTheme.errorColor;
    if (stock <= minStock) return AppTheme.warningColor;
    return AppTheme.successColor;
  }

  String _getStockStatus(int stock, int minStock) {
    if (stock == 0) return 'Habis';
    if (stock <= minStock) return 'Menipis';
    return 'Tersedia';
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Cek Stok'),
        bottom: TabBar(
          controller: _tabController,
          tabs: [
            Tab(
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const Icon(Icons.inventory_2, size: 18),
                  const SizedBox(width: 4),
                  Text('Semua (${_allProducts.length})'),
                ],
              ),
            ),
            Tab(
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const Icon(Icons.warning_amber, size: 18),
                  const SizedBox(width: 4),
                  Text('Menipis (${_lowStockProducts.length})'),
                ],
              ),
            ),
            Tab(
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const Icon(Icons.error_outline, size: 18),
                  const SizedBox(width: 4),
                  Text('Habis (${_outOfStockProducts.length})'),
                ],
              ),
            ),
          ],
        ),
      ),
      body: Column(
        children: [
          // Search
          Padding(
            padding: const EdgeInsets.all(16),
            child: TextField(
              controller: _searchController,
              onChanged: (value) => setState(() => _searchQuery = value),
              decoration: InputDecoration(
                hintText: 'Cari nama atau SKU...',
                prefixIcon: const Icon(Icons.search),
                suffixIcon: _searchQuery.isNotEmpty
                    ? IconButton(
                        icon: const Icon(Icons.clear),
                        onPressed: () {
                          _searchController.clear();
                          setState(() => _searchQuery = '');
                        },
                      )
                    : null,
              ),
            ),
          ),

          // Tab Views
          Expanded(
            child: TabBarView(
              controller: _tabController,
              children: [
                _buildProductList(_allProducts),
                _buildProductList(_lowStockProducts),
                _buildProductList(_outOfStockProducts),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildProductList(List<Map<String, dynamic>> products) {
    if (products.isEmpty) {
      return Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(
              Icons.inventory_2_outlined,
              size: 64,
              color: Colors.grey.shade300,
            ),
            const SizedBox(height: 16),
            Text(
              'Tidak ada produk',
              style: TextStyle(
                color: Colors.grey.shade500,
                fontSize: 16,
              ),
            ),
          ],
        ),
      );
    }

    return ListView.builder(
      padding: const EdgeInsets.symmetric(horizontal: 16),
      itemCount: products.length,
      itemBuilder: (context, index) {
        final product = products[index];
        final stock = product['stock'] as int;
        final minStock = product['minStock'] as int;
        final stockColor = _getStockColor(stock, minStock);
        final stockStatus = _getStockStatus(stock, minStock);

        return Container(
          margin: const EdgeInsets.only(bottom: 12),
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(
              color: stockColor.withOpacity(0.3),
            ),
            boxShadow: [
              BoxShadow(
                color: Colors.grey.withOpacity(0.1),
                blurRadius: 8,
              ),
            ],
          ),
          child: Row(
            children: [
              // Icon
              Container(
                width: 56,
                height: 56,
                decoration: BoxDecoration(
                  color: stockColor.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Icon(
                  Icons.inventory_2,
                  color: stockColor,
                  size: 28,
                ),
              ),
              const SizedBox(width: 16),

              // Info
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      product['name'],
                      style: const TextStyle(
                        fontWeight: FontWeight.bold,
                        fontSize: 15,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      product['sku'],
                      style: TextStyle(
                        color: Colors.grey.shade600,
                        fontSize: 12,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      product['category'],
                      style: TextStyle(
                        color: Colors.grey.shade500,
                        fontSize: 12,
                      ),
                    ),
                  ],
                ),
              ),

              // Stock Info
              Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 12,
                      vertical: 4,
                    ),
                    decoration: BoxDecoration(
                      color: stockColor.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: Text(
                      stockStatus,
                      style: TextStyle(
                        color: stockColor,
                        fontWeight: FontWeight.w600,
                        fontSize: 12,
                      ),
                    ),
                  ),
                  const SizedBox(height: 8),
                  RichText(
                    text: TextSpan(
                      style: const TextStyle(color: Colors.black),
                      children: [
                        TextSpan(
                          text: '$stock',
                          style: TextStyle(
                            fontWeight: FontWeight.bold,
                            fontSize: 24,
                            color: stockColor,
                          ),
                        ),
                        TextSpan(
                          text: ' / $minStock',
                          style: TextStyle(
                            color: Colors.grey.shade500,
                            fontSize: 14,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ],
          ),
        );
      },
    );
  }
}
