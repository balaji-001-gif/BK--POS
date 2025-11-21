import frappe

def execute(filters=None):
	columns = [
		{"fieldname": "item_name", "label": "Item Name", "fieldtype": "Data", "width": 200},
		{"fieldname": "quantity_sold", "label": "Quantity Sold", "fieldtype": "Int", "width": 150},
		{"fieldname": "total_revenue", "label": "Total Revenue", "fieldtype": "Currency", "width": 150}
	]
	
	# Mock Data
	data = [
		{"item_name": "Burger", "quantity_sold": 50, "total_revenue": 500.00},
		{"item_name": "Fries", "quantity_sold": 45, "total_revenue": 225.00},
		{"item_name": "Coke", "quantity_sold": 60, "total_revenue": 180.00},
	]
	
	return columns, data
