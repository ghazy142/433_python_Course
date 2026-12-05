import random
import matplotlib.pyplot as plt
import numpy as np

# Task 1 - Write a function which can calculate tax
"""
In a fantasy city, there is economy where we must define the tax,income system.
- if the person's income was not higher than 85,430 gold,
the tax was equal to 18% of the income minus 560 gold
- if the income was higher than this amount,
the tax was equal to 14,900 gold,
plus 27% of the surplus over 85,430 gold.
"""
def taxCalculator(income):
    if income < 85430:
        tax = income * 0.18 - 560
        if tax < 0:
            tax = 0.0
    else:
        tax = 14900 + (income - 85430) * 0.27

    return round(tax, 0)
incomes = [
    [10000, 100000, 65489, 223344, 987654],
    [84536, 987631, 758569, 98536, 436656],
    [64538, 525329, 966494, 421412, 98655],
    [865947, 924456, 214532, 126975, 5456],
]
taxes = []
'''for money in incomes:
    for per_person in money:
        tax = taxCalculator(per_person)
        taxes.append(tax)
for i in range(len(taxes)):
    print(f"Tax of person {i} is {taxes[i]}.")
'''

# Task 2 - Create list with list comprehension
def listComprehension():
    list1 = []
    for i in range(4, 76):
        list1.append(i)
    print(list1)
    # What is the difference?
    list2 = [x for x in range(4, 76)]
    print(list2)
#listComprehension()

# Task 3 - Generate even numbers to a list with list comprehension
def evenNumbers():
    list3 = [x for x in range(100) if x % 2 == 0]
    print(list3)
#evenNumbers()


# Task 4 -  Create matrix with list comprehension
def matrixComprehension():
    matrix = [[i for i in range(10)] for j in range(10)]
    matrix2 = [[j for i in range(10)] for j in range(10)]
    # What will be the difference between the two lists?
    print(matrix)
    print(matrix2)
#matrixComprehension()

# Task 5 - make a matrix with list comprehension
def matrixCreation():
    num = [[i ** 4 + j for i in range(10)] for j in range(3)]
    for item in num:
        print(item, end='\n')
#matrixCreation()


# Task 6 - Generate temperatures for each day
# Check which day was the hottest
def weatherCalculator():
    month = [[random.randint(-5, 32) for i in range(0, 24)] for j in range(30)]
    # print the values in rows (weeks)
    for item in month:
        print(item)
    # Check the hottest day
    avg_temp = []
    for day in month:
        avg_temp.append(round(np.mean(day),2))
    print(f"The average temperature of the days: \n {avg_temp}")
    max = np.max(avg_temp)
    index = avg_temp.index(max)+1
    print(f"The highest average temperature on the month was {max} celsius and it was on day {index}.")
    # Extra task - average temperature of the whole month
    avg_month = round(np.mean(avg_temp), 2)
    print(f"The average temperature of the whole month was {avg_month}.")
#weatherCalculator()

# Task 7 - Generating a multi-dimensional matrix / cubes
def cubes():
    cube_1 = []
    for building in range(3):
        list_2 = []
        for floor in range(3):
            list_1 = []
            for room in range(3):
                list_1.append(random.randint(0,1))
            list_2.append(list_1)
        cube_1.append(list_2)
    print(cube_1)

    cube_2 = [[[random.randint(0,1) for room in range(3)] for floor in range(3)] for building in range(3)]
    print(cube_2)
    print(cube_1[2][0][1])
#cubes()

# Creating a 3D Colorized cube
def cubePlot():
    axes = [5, 5, 5]
    data = np.ones(axes)
    alpha = 0.7
    colors = np.empty(axes + [4])

    colors[0] = [1, 0, 0, alpha]  # red
    colors[1] = [0, 1, 0, alpha]  # green
    colors[2] = [0, 0, 1, alpha]  # blue
    colors[3] = [1, 1, 0, alpha]  # yellow
    colors[4] = [1, 1, 1, alpha]  # grey

    fig = plt.figure()
    ax = fig.add_subplot(111, projection='3d')

    ax.voxels(data, facecolors=colors, edgecolors='grey')
    ax.set_title("Colorized Cube")
    plt.show()
cubePlot()

# Creating vectors in 3D space
def vectorPlot():
    fig = plt.figure()
    soa = np.array([
        [0, 0, 0, 1, 1, 4],
        [0, 0, 0, -1, -1, 2],
        [-1, -1, 2, 0.5, 2, 5],
        [1, 1, 1, 3, 3, 7]
    ])
    X, Y, Z, U, V, W = zip(*soa)
    print(X)
    print(Y)
    print(Z)
    ax = fig.add_subplot(111, projection='3d')
    ax.quiver(X, Y, Z, U, V, W)
    ax.set_xlim([-1, 2])
    ax.set_ylim([-1, 2])
    ax.set_zlim([-1, 8])
    ax.set_title("Vectors")

    plt.show()
vectorPlot()
