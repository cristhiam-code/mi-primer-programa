# Mi Primer Programa en Python
# Este programa demuestra el uso de print, input, y los tipos de datos: str, int, float y bool.

print("--- SISTEMA DE REGISTRO DE USUARIO ---")
print("¡Hola Mundo! Bienvenido a mi primer programa en Python.\n")

# 1. Uso de cadena de texto (str)
nombre = input("Ingresa tu nombre: ")
print("El tipo de dato de 'nombre' es:", type(nombre))

# 2. Uso de número entero (int)
edad_texto = input("Ingresa tu edad entera: ")
edad = int(edad_texto)  # Conversión de str a int
print("El tipo de dato de 'edad' ahora es:", type(edad))

# 3. Uso de número decimal (float)
estatura_texto = input("Ingresa tu estatura en metros (ej. 1.75): ")
estatura = float(estatura_texto)  # Conversión de str a float
print("El tipo de dato de 'estatura' ahora es:", type(estatura))

# 4. Uso de booleano (bool)
# Un string vacío "" se convierte en False, cualquier otro texto en True
estudiando_texto = input("¿Estás estudiando Python? (Escribe 'si' o presiona Enter para decir 'no'): ")
esta_estudiando = bool(estudiando_texto)  # Conversión de str a bool
print("El tipo de dato de 'esta_estudiando' ahora es:", type(esta_estudiando))

# 5. Salida de datos completa
print("\n--- RESUMEN DEL USUARIO ---")
# Convertimos todo a 'str' antes de imprimirlo junto
print("Nombre: " + nombre)
print("Edad: " + str(edad) + " años")
print("Estatura: " + str(estatura) + " metros")
print("¿Estudia Python?: " + str(esta_estudiando))
print("--------------------------------------")
print("¡Programa finalizado con éxito!")
