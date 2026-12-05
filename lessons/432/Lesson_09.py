# Task 1 - Basic operators

def basicOp():
    print(2 ** 2 ** 3)
    print((-2 / 4), (2 / 4), (2 // 4), (-2 // 4))
    print(5 % 4, -5 % 4, 5 % -4, -5 % -4)
    print((5 * ((25 % 13) + 100) / (2 * 13)) // 2)
    print(5 * 25 % 13 + 100 / 2 * 13 // 2)
    print(2 * 3 % 5)
    x = 0
    y = 10
    print(x < y and y % 2 == 0)

# basicOp()

# Task 2 - Bitwise operators
def bitwiseOp():
    print(bin(14)) # 1110
    print(bin(6)) # 110
    print(14 & 6) # bits that are in 14 and 6 too
    print(bin(14 & 6))
    print(14 | 6) # bits that are in 14 or 6 or both
    print(bin(14 | 6))
    print(14 ^ 6) # bits that are in 14 or 6 but not both
    print(bin(14 ^ 6))
    print(~14) # -(1110+1) = -1111 = -15

    print(14 >> 2) # shift 14 right by 2: 1110 -> 11 = 3
    print(bin(14 >> 2))
    print(14 << 2) # shift 14 left by 2: 1110 -> 111000 = 56
    print(bin(14 << 2))

# bitwiseOp()

# Task 3 - Comparing bitwise and arithmetic operators
def comparsion():
    if 6 % 2 == 0:
        print("Yes")
    if 6 & 1 == 0:  # 110 & 001 -> no bits are matching, so it equals to 0
        print("Still yes")

# comparsion()

# Task 4 - Arithmetic operators with bitwise
def arithmeticToBitwise(n):
    # Multiply with 2
    n <<= 1
    print(n)
    # Multiply again with 8 (n will be 4, so 4 * 8 will be 32)
    n <<= 3
    print(n)
    # Divide by 4
    n >>= 2
    print(n)

    # Check if an integer is even or odd
    if n & 1 == 0:  # n % 2 == 0
        print("even")
    else:
        print("odd")
# arithmeticToBitwise(2)

# Task 5 - Check that the input number is power of 2 using bitwise
def powerOfTwo(num):
    a = num
    if a > 0 and (a & (a - 1)) == 0:
        print("%d is a power of 2" % a)
    else:
        print("%d is NOT a power of 2" % a)

# powerOfTwo(32)


# Task 6 - Number systems
def numberSystemSwap():
    num = int(input("Give me a number to convert it\n"))  # 28
    con = int(input("Covert to?(binary(2), octal(8), hexadecimal(16))\n"))  # 2, 8, 16
    converted_num = 0
    if con == 2:
        converted_num = bin(num).replace("0b", "")
    elif con == 8:
        converted_num = oct(num).replace("0o", "")
    elif con == 16:
        converted_num = hex(num).replace("0x", "")
    else:
        print("Wrong data")

    print(converted_num)

# numberSystemSwap()

# Task 7 -> Using the 'sep' parameters to print out roles
def sepEnd():
    specialization = ['Druid', 'Barbarian', 'Wizard', 'Pirate', 'Engineer']
    for role in specialization:
        print(role, end='; ')
    print('')
    print('Hello', 'Logiscool', 'Programming', end=':')
    print('')
    print('Hello', 'Logiscool', 'Coding', sep=',', end=';')

# sepEnd()


# Task 8 - Sum of different number systems
def sum():
    print(123 + 0b1011101 + 0o723 + 0x51da)

# sum()

# Task 9 - Practicing bitwise operators
a = 13 # 1101
b = 6 # 110
c = 0
c = a & b # 100
print(f"The result is {c}")

c = a | b # 1111
print(f"The result is {c}")

c = a ^ b # 1011
print(f"The result is {c}")

c = ~a # -1110 <- negative of 1101+1
print(f"The result is {c}")
c = ~b # -111 <- negative of 110+1
print(f"The result is {c}")

# Task 10 - Shifting values

c = a<<2 # 110100
print(f"The result is {c}")
c = b>>2 # 1
print(f"The result is {c}")
c = a<<2 | b>>2 # 110100 + 1
print(f"The result is {c}")
