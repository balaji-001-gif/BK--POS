import frappe

def execute(filters=None):
	columns = [
		{"fieldname": "date", "label": "Date", "fieldtype": "Date", "width": 150},
		{"fieldname": "total_sales", "label": "Total Sales", "fieldtype": "Currency", "width": 150}
	]
	
	# Mock Data
	data = [
		{"date": "2024-05-20", "total_sales": 1500.00},
		{"date": "2024-05-21", "total_sales": 2300.50},
		{"date": "2024-05-22", "total_sales": 1850.00},
	]
	
	return columns, data
