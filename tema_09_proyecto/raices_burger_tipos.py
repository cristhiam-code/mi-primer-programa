print("=== Bienvenido a Raíces Burger ===")
print()
cantidad_texto = input("¿Cuántas hamburguesas quieres? ")
cantidad = int(cantidad_texto)
print("Cantidad (como número):", cantidad)
precio_texto = input("¿Cuál es el precio de cada hamburguesa? ")
precio = float(precio_texto)
print("Precio (como decimal):", precio)
total = cantidad * precio
print("Total de tu pedido:", total)
recibo = "Tu total es: $" + str(total)
print(recibo)
hay_pedido = bool(cantidad)
print("¿Hay pedido activo?", hay_pedido)
print("=== Gracias por tu pedido en Raíces Burger ===")


