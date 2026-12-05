# Task 1 - Creating and using a simple function

def printer():
    print("Hello World")

printer()

# Task 2 - Is it a prime number

def isItPrime():
    number = int(input("Enter a number:\n"))
    prime = True
    for i in range(2,number):
        if number % i == 0:
            prime = False
    if prime:
        print(number, "is a prime number.")
    else:
        print(number, "is not a prime number.")

isItPrime()

# Task 3 - Function parameter

def parameter(this_is_the_parameter):
    print(this_is_the_parameter)

# Function argument
parameter("This is the argument")
parameter(3+4)

# Task 4 - Is it a prime number with parameter

def isItPrimeWithParameter(num):
    prime = True
    for i in range(2,num):
        if num % i == 0:
            prime = False
    if prime:
        print(num, "is a prime number.")
    else:
        print(num, "is not a prime number.")

isItPrimeWithParameter(73)
isItPrimeWithParameter(12)

# Task 5 - Is that a right triangle?

def right_triangle(a,b,c):
    if (a**2 + b**2 == c**2) or (b**2 + c**2 == a**2) or (c**2 + a**2 == b**2):
        print("It is a right triangle.")
    else:
        print("It is not a right triangle.")

right_triangle(3, 4, 5)
right_triangle(4, 5, 6)

# Task 6 - Send argument with keyword

def func_numbers(q, r, p):
    a = p + q**2 + r**3
    print(a)

func_numbers(p=3, q=2, r=1)

# Task 6 - scope and lifetime of function variables

def func_num():
    x = 10
    print(x)

x = 20
print(x)
func_num()
print(x)

# Task 7 - Return

def func_return(p):
    if p >= 0:
        return p
    else:
        return -p

print(func_return(6))
print(func_return(-5))

# Task 8-9 - Car's fuel consumption
def liters_100km_to_miles_gallon(liters):
    gallon = liters/3.785411
    miles = 100/1.609344
    return miles/gallon

print(liters_100km_to_miles_gallon(6.3))

def miles_gallon_to_liters_100km(miles):
    km = miles*1.609344
    liters = 3.785411
    return 100*liters/km
print(miles_gallon_to_liters_100km(62))

# Task 10 - Return exits the function
def ExitFunction():
    for i in range(1,10):
        if i > 5:
            return "Run is over"
        print(i)

print(ExitFunction())


