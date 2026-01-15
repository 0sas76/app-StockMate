import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:intl/intl.dart';
import '../../../data/services/firestore_service.dart';

class POSScreen extends StatefulWidget {
  const POSScreen({super.key});

  @override
  State<POSScreen> createState() => _POSScreenState();
}

class _POSScreenState extends State<POSScreen> {
  final ProductsService _productsService = ProductsService();
  final TransactionsService _transactionsService = TransactionsService();
  final List<TransactionItem> _cart = [];
  String _paymentMethod = 'cash';
  double _paymentAmount = 0;
  String _customerName = 'Walk-in Customer';

  double get _subtotal => _cart.fold(0, (sum, item) => sum + item.subtotal);
  double get _tax => _subtotal * 0.1;
  double get _total => _subtotal + _tax;
  double get _change => _paymentMethod == 'cash' ? _paymentAmount - _total : 0;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [const Color(0xFF1A1A2E), const Color(0xFF0F0F1E)],
        ),
      ),
      child: SafeArea(
        child: Column(
          children: [
            // Header
            Padding(
              padding: EdgeInsets.all(24),
              child: Row(
                children: [
                  Text(
                    'Point of Sale',
                    style: GoogleFonts.poppins(
                      fontSize: 24,
                      fontWeight: FontWeight.bold,
                      color: Colors.white,
                    ),
                  ),
                  Spacer(),
                  if (_cart.isNotEmpty)
                    IconButton(
                      onPressed: () {
                        setState(() => _cart.clear());
                      },
                      icon: Icon(Icons.delete_outline, color: Colors.red),
                    ),
                ],
              ),
            ),

            // Product List
            Expanded(
              flex: 3,
              child: StreamBuilder<List<Product>>(
                stream: _productsService.getAllStream(),
                builder: (context, snapshot) {
                  if (!snapshot.hasData) {
                    return Center(
                      child: CircularProgressIndicator(
                        color: Color(0xFFD4AF37),
                      ),
                    );
                  }

                  final products =
                      snapshot.data!.where((p) => p.stock > 0).toList();

                  return GridView.builder(
                    padding: EdgeInsets.symmetric(horizontal: 24),
                    gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                      crossAxisCount: 2,
                      childAspectRatio: 0.85,
                      crossAxisSpacing: 12,
                      mainAxisSpacing: 12,
                    ),
                    itemCount: products.length,
                    itemBuilder: (context, index) {
                      final product = products[index];
                      return _buildProductCard(product);
                    },
                  );
                },
              ),
            ),

            // Cart Summary
            Container(
              padding: EdgeInsets.all(24),
              decoration: BoxDecoration(
                color: Color(0xFF1A1A2E),
                borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
                boxShadow: [
                  BoxShadow(
                    color: Colors.black.withOpacity(0.3),
                    blurRadius: 20,
                    offset: Offset(0, -5),
                  ),
                ],
              ),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  // Cart Items Count
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        'Keranjang (${_cart.length} item)',
                        style: GoogleFonts.poppins(
                          fontSize: 16,
                          fontWeight: FontWeight.bold,
                          color: Colors.white,
                        ),
                      ),
                      Text(
                        _formatCurrency(_total),
                        style: GoogleFonts.poppins(
                          fontSize: 20,
                          fontWeight: FontWeight.bold,
                          color: Color(0xFFD4AF37),
                        ),
                      ),
                    ],
                  ),
                  SizedBox(height: 16),
                  // Checkout Button
                  SizedBox(
                    width: double.infinity,
                    height: 54,
                    child: ElevatedButton(
                      onPressed:
                          _cart.isEmpty ? null : () => _showCheckoutDialog(),
                      style: ElevatedButton.styleFrom(
                        backgroundColor: Color(0xFFD4AF37),
                        foregroundColor: Colors.black,
                        disabledBackgroundColor: Colors.grey.shade800,
                        elevation: 0,
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(16),
                        ),
                      ),
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Icon(Icons.shopping_cart_checkout),
                          SizedBox(width: 8),
                          Text(
                            'Checkout',
                            style: GoogleFonts.poppins(
                              fontSize: 16,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildProductCard(Product product) {
    return InkWell(
      onTap: () => _addToCart(product),
      borderRadius: BorderRadius.circular(16),
      child: Container(
        padding: EdgeInsets.all(12),
        decoration: BoxDecoration(
          color: Colors.white.withOpacity(0.05),
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: Colors.white.withOpacity(0.1)),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              width: double.infinity,
              height: 80,
              decoration: BoxDecoration(
                color: Color(0xFFD4AF37).withOpacity(0.2),
                borderRadius: BorderRadius.circular(12),
              ),
              child: Icon(
                Icons.inventory_2,
                color: Color(0xFFD4AF37),
                size: 40,
              ),
            ),
            SizedBox(height: 8),
            Text(
              product.name,
              style: GoogleFonts.poppins(
                fontSize: 13,
                fontWeight: FontWeight.w600,
                color: Colors.white,
              ),
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
            ),
            Spacer(),
            Text(
              _formatCurrency(product.sellingPrice),
              style: GoogleFonts.poppins(
                fontSize: 15,
                fontWeight: FontWeight.bold,
                color: Color(0xFFD4AF37),
              ),
            ),
            Text(
              'Stok: ${product.stock}',
              style: GoogleFonts.inter(fontSize: 11, color: Colors.white60),
            ),
          ],
        ),
      ),
    );
  }

  void _addToCart(Product product) {
    setState(() {
      final existingIndex = _cart.indexWhere(
        (item) => item.productId == product.id,
      );
      if (existingIndex >= 0) {
        final existing = _cart[existingIndex];
        if (existing.quantity < product.stock) {
          _cart[existingIndex] = TransactionItem(
            productId: existing.productId,
            productName: existing.productName,
            quantity: existing.quantity + 1,
            price: existing.price,
            subtotal: existing.price * (existing.quantity + 1),
          );
        } else {
          ScaffoldMessenger.of(
            context,
          ).showSnackBar(SnackBar(content: Text('Stok tidak cukup')));
        }
      } else {
        _cart.add(
          TransactionItem(
            productId: product.id ?? '',
            productName: product.name,
            quantity: 1,
            price: product.sellingPrice,
            subtotal: product.sellingPrice,
          ),
        );
      }
    });
  }

  void _showCheckoutDialog() {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        backgroundColor: Color(0xFF1A1A2E),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        title: Text(
          'Checkout',
          style: GoogleFonts.poppins(color: Colors.white),
        ),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              // Total
              Text(
                'Total: ${_formatCurrency(_total)}',
                style: GoogleFonts.poppins(
                  fontSize: 20,
                  fontWeight: FontWeight.bold,
                  color: Color(0xFFD4AF37),
                ),
              ),
              SizedBox(height: 16),
              // Payment Method
              DropdownButtonFormField<String>(
                value: _paymentMethod,
                dropdownColor: Color(0xFF1A1A2E),
                style: TextStyle(color: Colors.white),
                decoration: InputDecoration(
                  labelText: 'Metode Pembayaran',
                  labelStyle: TextStyle(color: Colors.white70),
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(12),
                    borderSide: BorderSide(color: Colors.white30),
                  ),
                ),
                items: [
                  DropdownMenuItem(value: 'cash', child: Text('Tunai')),
                  DropdownMenuItem(value: 'card', child: Text('Kartu')),
                  DropdownMenuItem(value: 'qris', child: Text('QRIS')),
                ],
                onChanged: (value) {
                  setState(() => _paymentMethod = value!);
                },
              ),
              if (_paymentMethod == 'cash') ...[
                SizedBox(height: 16),
                TextField(
                  style: TextStyle(color: Colors.white),
                  keyboardType: TextInputType.number,
                  decoration: InputDecoration(
                    labelText: 'Jumlah Bayar',
                    labelStyle: TextStyle(color: Colors.white70),
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                    ),
                  ),
                  onChanged: (value) {
                    setState(
                      () => _paymentAmount = double.tryParse(value) ?? 0,
                    );
                  },
                ),
                if (_paymentAmount > 0)
                  Padding(
                    padding: EdgeInsets.only(top: 8),
                    child: Text(
                      'Kembalian: ${_formatCurrency(_change)}',
                      style: TextStyle(color: Colors.white),
                    ),
                  ),
              ],
            ],
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: Text('Batal', style: TextStyle(color: Colors.white70)),
          ),
          ElevatedButton(
            onPressed: () async {
              if (_paymentMethod == 'cash' && _paymentAmount < _total) {
                ScaffoldMessenger.of(
                  context,
                ).showSnackBar(SnackBar(content: Text('Jumlah bayar kurang')));
                return;
              }

              try {
                await _transactionsService.add(
                  Transaction(
                    transactionNumber: '',
                    date: DateTime.now(),
                    customerName: _customerName,
                    cashierName: 'POS',
                    items: _cart,
                    subtotal: _subtotal,
                    tax: _tax,
                    discount: 0,
                    total: _total,
                    paymentMethod: _paymentMethod,
                    paymentAmount:
                        _paymentMethod == 'cash' ? _paymentAmount : _total,
                    change: _change,
                    status: 'completed',
                  ),
                );

                setState(() {
                  _cart.clear();
                  _paymentAmount = 0;
                });

                Navigator.pop(context);
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(
                    content: Text('Transaksi berhasil'),
                    backgroundColor: Colors.green,
                  ),
                );
              } catch (e) {
                ScaffoldMessenger.of(
                  context,
                ).showSnackBar(SnackBar(content: Text('Gagal: $e')));
              }
            },
            style: ElevatedButton.styleFrom(backgroundColor: Color(0xFFD4AF37)),
            child: Text('Proses', style: TextStyle(color: Colors.black)),
          ),
        ],
      ),
    );
  }

  String _formatCurrency(double amount) {
    return NumberFormat.currency(
      locale: 'id_ID',
      symbol: 'Rp ',
      decimalDigits: 0,
    ).format(amount);
  }
}
