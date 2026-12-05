import random
# Task 1 - Creating a matrix
def createMatrix():
    matrix_1 = [[1, 2, 3, 4],
                [5, 6, 7, 8],
                [9, 10, 11, 12],
                [13, 14, 15, 16]]
    print(matrix_1)
createMatrix()

# Task 2 - Creating a matrix by generating numbers
def createMatrix2():
    matrix_2 = []
    for i in range(4):
        temp_list = []
        for j in range(3):
            temp_list.append(j)
        matrix_2.append(temp_list)
    print(matrix_2)

def createMatrix3():
    matrix_2 = []
    for i in range(3):
        temp_list = []
        for j in range(4):
            temp_list.append(j)
        matrix_2.append(temp_list)
    print(matrix_2)

createMatrix2()
createMatrix3()

# Task 3 - Change a matrix element to something else
# - string to number
# - number to string
# - number to boolean
def modifyMatrix():
    matrix = [
        [1, True, 3, 'd', 5],
        [45.4, 2, 9, 'b', 6],
        [99, 22, 'a', 4, 'g'],
        [5, 12, 3, 'k', 'e'],
        [0, 21, 35, False, 56],
    ]
    print("Before:")
    for i in range(len(matrix)):
        print(matrix[i])
    row = -1
    while row < 0 or row > 4:
        row = int(input("Give me a number to change the matrix ROW value:"))
    col = -1
    while col < 0 or col > 4:
        col = int(input("Give me a number to change the matrix COLUMN value:"))
    change_to = input("Change the item to:\n")
    change_type = input("Which type(str, int, bool)?\n")
    if change_type == "str":
        change_to = str(change_to)
    elif change_type == "int":
        change_to = int(change_to)
    elif change_type == "bool":
        change_to = bool(change_to)
    else:
        print("Wrong type selected")
        return
    matrix[row][col] = change_to
    print("After:")
    for i in range(len(matrix)):
        print(matrix[i])
modifyMatrix()


# Task 4 - Get values from a matrix
data = ["shirt number", "name", "age", "height", "weight"]
team = [[1, "Nora", 24, 176, 62],
        [4, "Noemie", 25, 180, 67],
        [13, "Emily", 22, 178, 60],
        [42, "Lisa", 23, 179, 63],
        [99, "Greta", 27, 176, 81]]

print(team[2]) # third row
print(team[-1]) # last row
print(team[2][1]) # third row, second column
print(team[2][-1]) # third row, last column
column = []
for i in team:
    column.append(i[1]) # second column
print(column)
for i in range(len(team)):
    for j in range(len(team[0])):
        print(team[i][j]) # each item from the matrix by index
for row in team:
    for item in row:
        print(item) # each item from the matrix by item

# Task 5 - Sorting a matrix elements
def sortingMatrix():
    matrix = []
    for i in range(5):
        temp = []
        for i in range(5):
            temp.append(random.randint(0,10))
        matrix.append(temp)
    print(matrix)

    matrix.sort()  # How will it settle?
    print(matrix)

    for item in matrix:  # How will it settle?
        item.sort()
    print(matrix)
sortingMatrix()

# Task 6 - Individual task - print matrix rows one by one

# Task 7 - Make your current timetable
def timetableGenerator():
    table = [["Biology","P.E","math","History","literature","physics","physics"],  # Monday
             ["math","History","grammar","English","literature","P.E","P.E"],  # Tuesday
             ["I.T","I.T","literature","grammar","math","chemistry"],  # Wednesday
             ["chemistry","I.T","","History","Biology","physics","English"],  # Thursday
             ["math","I.T","P.E","History","Biology"],]  # Friday

    time_table = []
    for j in range(5):
        temp_table = []
        for i in range(int(input("How much lesson will you have today??\n"))):
            lesson = input("Which lesson do you have today?\n")
            temp_table.append(lesson)
        time_table.append(temp_table)
    days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
    ind = 0
    for t in time_table:
        print(f"{days[ind]}:{t}", end='\n')
        ind += 1
timetableGenerator()

# Task 8 - Magic square (3x3)
def magicSquare():
    n = 3
    magic_square = []
    for x in range(n):
        temp = []
        for y in range(n):
            temp.append(0)
        magic_square.append(temp)

    i = 0
    j = int(n / 2)
    num = 1
    while num <= (n * n):
        magic_square[i][j] = num
        num += 1
        # new_i, new_j = (i-1)%n, (j+1)%n - this is the complex but fast version

        # this is the less complex but longer version
        new_i = i-1
        new_j = j+1
        if new_i < 0:
            new_i = n-1
        if new_j > n-1:
            new_j = 0

        if magic_square[new_i][new_j]:
            i += 1
        else:
            i, j = new_i, new_j
    for i in magic_square:
        print(i)
    print("Magic Squre for n =", n)
    print("Sum of each row and column", n * (n * n + 1) / 2, "\n")
magicSquare()
