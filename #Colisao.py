#Colisao

x1 = input('entre com o valor de x1: ')
y1 = input('entre com o valor de y1: ')
w1 = input('entre com o valor de w1: ')
h1= input('entre com o valor de h1: ')

x2 = input('entre com o valor de x2: ')
y2 = input('entre com o valor de y2: ')
w2 = input('entre com o valor de w2: ')
h2 = input('entre com o valor de h2: ')

nao_esta_cruzando_em_y = (y2 + h2 < y1) or (y2 > y1 + h1)
esta_cruzando_em_y = (y2 + h2 <= y1 and y2 + h2 <= y1 + h1) or (y2 >= y1 and y2 <= y1 + h1)

nao_esta_cruzando_em_x = (x2 + w2 < x1) or (x2 > x1 + w1)
esta_cruzando_em_x = (x2 + w2 <= x1 and x2 +w2 <= x1 + w1) or (x2 >= x1 and y2 <= x1 + w1)

if esta_cruzando_em_y and esta_cruzando_em_x:
    print ('Os poligonos estão cruzando')
else:
    print('Os poligonos não estão cruzando')
    